from django.urls import path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db import connection
import json
import random

def execute_sql(sql, params=None):
    with connection.cursor() as cursor:
        cursor.execute(sql, params or [])
        if cursor.description:
            columns = [col[0] for col in cursor.description]
            return [dict(zip(columns, row)) for row in cursor.fetchall()]
        return []

@csrf_exempt
def auctions_list(request):
    if request.method == 'GET':
        sql = '''
            SELECT 
                a.*,
                (SELECT COUNT(*) FROM bids WHERE auction_id = a.id) as bid_count
            FROM auctions a
            ORDER BY a.created_at DESC
        '''
        auctions = execute_sql(sql)
        
        for auction in auctions:
            auction['status_display'] = auction['status'].capitalize()
            
        return JsonResponse(auctions, safe=False)
    
    if request.method == 'POST':
        body = json.loads(request.body)
        
        sql = '''
            INSERT INTO auctions 
            (chit_fund_id, month_number, total_pool, min_bid, max_bid, status)
            VALUES (%s, %s, %s, %s, %s, %s)
            RETURNING id, chit_fund_id, month_number, total_pool, status
        '''
        
        result = execute_sql(sql, [
            body['chit_fund_id'],
            body['month_number'],
            body['total_pool'],
            body.get('min_bid', 0),
            body.get('max_bid', body['total_pool']),
            'active'
        ])
        
        return JsonResponse(result[0] if result else {}, status=201)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def auction_detail(request, auction_id):
    if request.method == 'GET':
        sql = '''
            SELECT 
                a.*,
                (SELECT COUNT(*) FROM bids WHERE auction_id = a.id) as bid_count
            FROM auctions a
            WHERE a.id = %s
        '''
        auctions = execute_sql(sql, [auction_id])
        
        if not auctions:
            return JsonResponse({'error': 'Not found'}, status=404)
        
        auction = auctions[0]
        auction['status_display'] = auction['status'].capitalize()
        
        return JsonResponse(auction)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def place_bid(request, auction_id):
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    try:
        body = json.loads(request.body)
        user_id = body.get('user_id')
        bid_amount = body.get('bid_amount')
        
        if not user_id or not bid_amount:
            return JsonResponse({'error': 'user_id and bid_amount required'}, status=400)
        
        auction_sql = 'SELECT status, max_bid FROM auctions WHERE id = %s'
        auction_info = execute_sql(auction_sql, [auction_id])
        
        if not auction_info:
            return JsonResponse({'error': 'Auction not found'}, status=404)
        
        if auction_info[0]['status'] != 'active':
            return JsonResponse({'error': 'Auction is not active'}, status=400)
        
        if float(bid_amount) > float(auction_info[0]['max_bid']):
            return JsonResponse({'error': 'Bid exceeds maximum'}, status=400)
        
        execute_sql('UPDATE bids SET is_winning = FALSE WHERE auction_id = %s', [auction_id])
        
        bid_sql = '''
            INSERT INTO bids (auction_id, user_id, bid_amount, is_winning)
            VALUES (%s, %s, %s, TRUE)
            RETURNING id, auction_id, user_id, bid_amount, created_at
        '''
        result = execute_sql(bid_sql, [auction_id, user_id, bid_amount])
        
        if result:
            return JsonResponse({
                'success': True,
                'message': 'Bid placed successfully',
                'bid': result[0]
            }, status=201)
        else:
            return JsonResponse({'error': 'Failed to place bid'}, status=500)
            
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
def get_bids(request, auction_id):
    if request.method == 'GET':
        sql = '''
            SELECT * FROM bids
            WHERE auction_id = %s
            ORDER BY bid_amount DESC, created_at ASC
        '''
        bids = execute_sql(sql, [auction_id])
        return JsonResponse(bids, safe=False)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def close_auction(request, auction_id):
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    try:
        body = json.loads(request.body)
        commission_percentage = body.get('commission_percentage', 5.0)
        
        winning_bid_sql = 'SELECT * FROM bids WHERE auction_id = %s AND is_winning = TRUE LIMIT 1'
        winning_bid = execute_sql(winning_bid_sql, [auction_id])
        
        if not winning_bid:
            return JsonResponse({'error': 'No winning bid found'}, status=400)
        
        auction_sql = 'SELECT total_pool FROM auctions WHERE id = %s'
        auction_info = execute_sql(auction_sql, [auction_id])
        
        total_pool = float(auction_info[0]['total_pool'])
        discount = float(winning_bid[0]['bid_amount'])
        commission = discount * (float(commission_percentage) / 100)
        surplus = discount - commission
        net_payout = total_pool - discount
        
        update_sql = '''
            UPDATE auctions
            SET winning_bid = %s,
                winner_user_id = %s,
                commission_deducted = %s,
                net_payout = %s,
                surplus_generated = %s,
                status = 'closed',
                closed_at = NOW()
            WHERE id = %s
        '''
        
        execute_sql(update_sql, [
            discount,
            winning_bid[0]['user_id'],
            commission,
            net_payout,
            surplus,
            auction_id
        ])
        
        return JsonResponse({
            'success': True,
            'winner_user_id': winning_bid[0]['user_id'],
            'net_payout': net_payout,
            'surplus_generated': surplus
        })
        
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
def lucky_draws_list(request):
    if request.method == 'GET':
        sql = '''
            SELECT 
                ld.*,
                (SELECT COUNT(*) FROM draw_participants WHERE draw_id = ld.id) as participant_count
            FROM lucky_draws ld
            ORDER BY ld.created_at DESC
        '''
        draws = execute_sql(sql)
        
        for draw in draws:
            draw['status_display'] = draw['status'].capitalize()
            
        return JsonResponse(draws, safe=False)
    
    if request.method == 'POST':
        body = json.loads(request.body)
        
        sql = '''
            INSERT INTO lucky_draws 
            (chit_fund_id, month_number, total_pool, status)
            VALUES (%s, %s, %s, %s)
            RETURNING id, chit_fund_id, month_number, total_pool, status
        '''
        
        result = execute_sql(sql, [
            body['chit_fund_id'],
            body['month_number'],
            body['total_pool'],
            'pending'
        ])
        
        return JsonResponse(result[0] if result else {}, status=201)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def lucky_draw_detail(request, draw_id):
    if request.method == 'GET':
        sql = '''
            SELECT 
                ld.*,
                (SELECT COUNT(*) FROM draw_participants WHERE draw_id = ld.id) as participant_count
            FROM lucky_draws ld
            WHERE ld.id = %s
        '''
        draws = execute_sql(sql, [draw_id])
        
        if not draws:
            return JsonResponse({'error': 'Not found'}, status=404)
        
        draw = draws[0]
        draw['status_display'] = draw['status'].capitalize()
        
        return JsonResponse(draw)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def execute_draw(request, draw_id):
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    try:
        body = json.loads(request.body)
        commission_percentage = body.get('commission_percentage', 5.0)
        
        draw_sql = 'SELECT chit_fund_id, total_pool, status FROM lucky_draws WHERE id = %s'
        draw_info = execute_sql(draw_sql, [draw_id])
        
        if not draw_info:
            return JsonResponse({'error': 'Draw not found'}, status=404)
        
        if draw_info[0]['status'] != 'pending':
            return JsonResponse({'error': 'Draw already executed'}, status=400)
        
        participants_sql = '''
            SELECT dp.*, cm.user_id 
            FROM draw_participants dp
            JOIN chit_members cm ON dp.member_id = cm.id
            WHERE dp.draw_id = %s
        '''
        participants = execute_sql(participants_sql, [draw_id])
        
        if not participants:
            chit_fund_id = draw_info[0]['chit_fund_id']
            
            members_sql = '''
                SELECT cm.id as member_id, cm.user_id
                FROM chit_members cm
                WHERE cm.chit_fund_id = %s AND cm.is_active = TRUE AND cm.has_won = FALSE
            '''
            members = execute_sql(members_sql, [chit_fund_id])
            
            if not members:
                return JsonResponse({'error': 'No eligible members found'}, status=400)
            
            for idx, member in enumerate(members):
                insert_participant_sql = '''
                    INSERT INTO draw_participants (draw_id, member_id, user_id, ticket_number)
                    VALUES (%s, %s, %s, %s)
                '''
                execute_sql(insert_participant_sql, [draw_id, member['member_id'], member['user_id'], idx + 1])
            
            participants = execute_sql(participants_sql, [draw_id])
        
        winner = random.choice(participants)
        
        total_pool = float(draw_info[0]['total_pool'])
        commission = total_pool * (float(commission_percentage) / 100)
        prize_amount = total_pool - commission
        surplus = 0
        
        update_sql = '''
            UPDATE lucky_draws
            SET winner_user_id = %s,
                winner_member_id = %s,
                prize_amount = %s,
                commission_deducted = %s,
                surplus_generated = %s,
                draw_date = NOW(),
                status = 'completed'
            WHERE id = %s
        '''
        
        execute_sql(update_sql, [
            winner['user_id'],
            winner['member_id'],
            prize_amount,
            commission,
            surplus,
            draw_id
        ])
        
        mark_winner_sql = 'UPDATE chit_members SET has_won = TRUE, won_month = (SELECT month_number FROM lucky_draws WHERE id = %s) WHERE id = %s'
        execute_sql(mark_winner_sql, [draw_id, winner['member_id']])
        
        return JsonResponse({
            'success': True,
            'winner_user_id': winner['user_id'],
            'winner_ticket': winner['ticket_number'],
            'prize_amount': prize_amount,
            'commission': commission
        })
        
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
def get_draw_participants(request, draw_id):
    if request.method == 'GET':
        sql = '''
            SELECT dp.*, cm.user_id
            FROM draw_participants dp
            JOIN chit_members cm ON dp.member_id = cm.id
            WHERE dp.draw_id = %s
            ORDER BY dp.ticket_number ASC
        '''
        participants = execute_sql(sql, [draw_id])
        return JsonResponse(participants, safe=False)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

urlpatterns = [
    path('api/auctions/', auctions_list),
    path('api/auctions/<int:auction_id>/', auction_detail),
    path('api/auctions/<int:auction_id>/bids/', get_bids),
    path('api/auctions/<int:auction_id>/place_bid/', place_bid),
    path('api/auctions/<int:auction_id>/close/', close_auction),
    path('api/draws/', lucky_draws_list),
    path('api/draws/<int:draw_id>/', lucky_draw_detail),
    path('api/draws/<int:draw_id>/execute/', execute_draw),
    path('api/draws/<int:draw_id>/participants/', get_draw_participants),
]