from django.urls import path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db import connection
import json
from decimal import Decimal

def execute_sql(sql, params=None):
    with connection.cursor() as cursor:
        cursor.execute(sql, params or [])
        if cursor.description:
            columns = [col[0] for col in cursor.description]
            return [dict(zip(columns, row)) for row in cursor.fetchall()]
        return []

def get_default_rules():
    return {
        "commission_type": "percentage",
        "commission_percentage": 5.0,
        "commission_slabs": [],
        "surplus_distribution_method": "equal",
        "allow_multiple_wins": False,
        "allow_early_exit": False,
        "auto_deduct_surplus": True,
        "min_bid_threshold_percentage": 70,
        "late_payment_penalty_percentage": 2.0,
        "grace_period_days": 3,
        "month_lock_after_execution": True
    }

@csrf_exempt
def chits_list(request):
    if request.method == 'GET':
        sql = '''
            SELECT 
                cf.*,
                (SELECT COUNT(*) FROM chit_members WHERE chit_fund_id = cf.id AND is_active = TRUE) as joined_members
            FROM chit_funds cf
            ORDER BY cf.created_at DESC
        '''
        chits = execute_sql(sql)
        
        for chit in chits:
            chit['progress_percentage'] = round((chit['current_month'] / chit['duration_months']) * 100, 2) if chit['duration_months'] > 0 else 0
            chit['status_display'] = chit['status'].capitalize()
            chit['type'] = chit.get('chit_type', 'auction').replace('_', ' ').title()
            chit['type_code'] = chit.get('chit_type', 'auction')
            
            if not chit.get('rules'):
                chit['rules'] = get_default_rules()
            elif isinstance(chit['rules'], str):
                chit['rules'] = json.loads(chit['rules'])
            
            can_join = chit['joined_members'] < chit['total_members'] and chit['status'] != 'completed'
            can_start = chit['status'] == 'pending' and chit['joined_members'] >= chit['total_members']
            can_execute = chit['status'] == 'active'
            can_close = chit['current_month'] >= chit['duration_months']
            
            chit['permissions'] = {
                'can_view': True,
                'can_join': can_join,
                'can_leave': False,
                'can_bid': can_execute and chit['type_code'] == 'auction',
                'can_draw': can_execute and chit['type_code'] == 'lucky_draw',
                'can_edit': True,
                'can_delete': chit['status'] == 'pending',
                'can_start': can_start,
                'can_close': can_close
            }
            
        return JsonResponse(chits, safe=False)
    
    if request.method == 'POST':
        body = json.loads(request.body)
        
        rules = body.get('rules', get_default_rules())
        if isinstance(rules, dict):
            rules = json.dumps(rules)
        
        sql = '''
            INSERT INTO chit_funds 
            (name, total_amount, monthly_installment, duration_months, total_members, 
             commission_percentage, status, current_month, created_by_user_id, 
             created_at, updated_at, chit_type, rules, accumulated_surplus)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, NOW(), NOW(), %s, %s, %s)
            RETURNING id, name, total_amount, status
        '''
        
        result = execute_sql(sql, [
            body['name'],
            body['total_amount'],
            body['monthly_installment'],
            body['duration_months'],
            body['total_members'],
            body.get('commission_percentage', 5),
            'pending',
            0,
            body.get('created_by_user_id', 1),
            body.get('type', 'auction'),
            rules,
            0
        ])
        
        return JsonResponse(result[0] if result else {}, status=201)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def chit_detail(request, chit_id):
    if request.method == 'GET':
        sql = '''
            SELECT 
                cf.*,
                (SELECT COUNT(*) FROM chit_members WHERE chit_fund_id = cf.id AND is_active = TRUE) as joined_members
            FROM chit_funds cf
            WHERE cf.id = %s
        '''
        chits = execute_sql(sql, [chit_id])
        
        if not chits:
            return JsonResponse({'error': 'Not found'}, status=404)
        
        chit = chits[0]
        chit['progress_percentage'] = round((chit['current_month'] / chit['duration_months']) * 100, 2) if chit['duration_months'] > 0 else 0
        chit['status_display'] = chit['status'].capitalize()
        chit['type'] = chit.get('chit_type', 'auction').replace('_', ' ').title()
        chit['type_code'] = chit.get('chit_type', 'auction')
        
        if not chit.get('rules'):
            chit['rules'] = get_default_rules()
        elif isinstance(chit['rules'], str):
            chit['rules'] = json.loads(chit['rules'])
        
        can_join = chit['joined_members'] < chit['total_members'] and chit['status'] != 'completed'
        can_start = chit['status'] == 'pending' and chit['joined_members'] >= chit['total_members']
        can_execute = chit['status'] == 'active'
        can_close = chit['current_month'] >= chit['duration_months']
        
        chit['permissions'] = {
            'can_view': True,
            'can_join': can_join,
            'can_leave': False,
            'can_bid': can_execute and chit['type_code'] == 'auction',
            'can_draw': can_execute and chit['type_code'] == 'lucky_draw',
            'can_edit': True,
            'can_delete': chit['status'] == 'pending',
            'can_start': can_start,
            'can_close': can_close
        }
        
        return JsonResponse(chit)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def join_chit(request, chit_id):
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    try:
        body = json.loads(request.body)
        user_id = body.get('user_id')
        
        if not user_id:
            return JsonResponse({'error': 'user_id is required'}, status=400)
        
        chit_sql = 'SELECT total_members, (SELECT COUNT(*) FROM chit_members WHERE chit_fund_id = %s AND is_active = TRUE) as current_members FROM chit_funds WHERE id = %s'
        chit_info = execute_sql(chit_sql, [chit_id, chit_id])
        
        if not chit_info:
            return JsonResponse({'error': 'Chit not found'}, status=404)
        
        if chit_info[0]['current_members'] >= chit_info[0]['total_members']:
            return JsonResponse({'error': 'Chit is full'}, status=400)
        
        check_sql = 'SELECT id FROM chit_members WHERE chit_fund_id = %s AND user_id = %s'
        existing = execute_sql(check_sql, [chit_id, user_id])
        
        if existing:
            return JsonResponse({'error': 'Already a member'}, status=400)
        
        join_sql = '''
            INSERT INTO chit_members (chit_fund_id, user_id, joined_at, is_active, has_won)
            VALUES (%s, %s, NOW(), TRUE, FALSE)
            RETURNING id, chit_fund_id, user_id, joined_at
        '''
        result = execute_sql(join_sql, [chit_id, user_id])
        
        if result:
            return JsonResponse({
                'success': True,
                'message': 'Successfully joined chit',
                'member': result[0]
            }, status=201)
        else:
            return JsonResponse({'error': 'Failed to join'}, status=500)
            
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
def check_membership(request, chit_id):
    if request.method == 'GET':
        user_id = request.GET.get('user_id')
        
        if not user_id:
            return JsonResponse({'error': 'user_id required'}, status=400)
        
        sql = 'SELECT id, joined_at, has_won FROM chit_members WHERE chit_fund_id = %s AND user_id = %s AND is_active = TRUE'
        result = execute_sql(sql, [chit_id, user_id])
        
        return JsonResponse({
            'is_member': len(result) > 0,
            'member_info': result[0] if result else None
        })
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def get_members(request, chit_id):
    if request.method == 'GET':
        sql = '''
            SELECT 
                cm.id,
                cm.user_id,
                cm.joined_at,
                cm.has_won,
                cm.won_month,
                cm.won_amount,
                cm.win_method,
                (SELECT COUNT(*) FROM chit_payments WHERE member_id = cm.id) as payments_made
            FROM chit_members cm
            WHERE cm.chit_fund_id = %s AND cm.is_active = TRUE
            ORDER BY cm.joined_at ASC
        '''
        members = execute_sql(sql, [chit_id])
        return JsonResponse(members, safe=False)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def get_transactions(request, chit_id):
    if request.method == 'GET':
        sql = '''
            SELECT * FROM chit_transactions
            WHERE chit_fund_id = %s
            ORDER BY created_at DESC
        '''
        transactions = execute_sql(sql, [chit_id])
        return JsonResponse(transactions, safe=False)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def get_payments(request, chit_id):
    if request.method == 'GET':
        member_id = request.GET.get('member_id')
        
        if member_id:
            sql = '''
                SELECT * FROM chit_payments
                WHERE chit_fund_id = %s AND member_id = %s
                ORDER BY month_number ASC
            '''
            payments = execute_sql(sql, [chit_id, member_id])
        else:
            sql = '''
                SELECT 
                    cp.*,
                    cm.user_id
                FROM chit_payments cp
                LEFT JOIN chit_members cm ON cp.member_id = cm.id
                WHERE cp.chit_fund_id = %s
                ORDER BY cp.month_number DESC, cp.payment_date DESC
            '''
            payments = execute_sql(sql, [chit_id])
        
        return JsonResponse(payments, safe=False)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

urlpatterns = [
    path('api/chits/', chits_list),
    path('api/chits/<int:chit_id>/', chit_detail),
    path('api/chits/<int:chit_id>/join/', join_chit),
    path('api/chits/<int:chit_id>/check_membership/', check_membership),
    path('api/chits/<int:chit_id>/members/', get_members),
    path('api/chits/<int:chit_id>/transactions/', get_transactions),
    path('api/chits/<int:chit_id>/payments/', get_payments),
]