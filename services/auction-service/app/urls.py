from django.urls import path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

auctions = []
bids = []

@csrf_exempt
def auction_list(request):
    if request.method == 'GET':
        return JsonResponse({'auctions': auctions})
    if request.method == 'POST':
        data = json.loads(request.body)
        auction = {
            'id': len(auctions) + 1,
            'chit_group_id': data.get('chit_group_id'),
            'month_number': data.get('month_number', 1),
            'total_pool': data.get('total_pool', 10000),
            'status': 'active',
            'bids': []
        }
        auctions.append(auction)
        return JsonResponse(auction, status=201)

@csrf_exempt
def place_bid(request, auction_id):
    if request.method == 'POST':
        data = json.loads(request.body)
        bid = {
            'id': len(bids) + 1,
            'auction_id': auction_id,
            'member_name': data.get('member_name'),
            'bid_amount': data.get('bid_amount')
        }
        bids.append(bid)
        return JsonResponse(bid, status=201)
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def finalize_auction(request, auction_id):
    if request.method == 'POST':
        data = json.loads(request.body)
        winning_bid_id = data.get('winning_bid_id')
        
        auction = next((a for a in auctions if a['id'] == auction_id), None)
        if auction:
            auction['status'] = 'completed'
            auction['winning_bid_id'] = winning_bid_id
            
            winning_bid = next((b for b in bids if b['id'] == winning_bid_id), None)
            if winning_bid:
                surplus = float(auction['total_pool']) - float(winning_bid['bid_amount'])
                auction['surplus'] = surplus
                return JsonResponse({'status': 'completed', 'surplus': surplus})
        
        return JsonResponse({'error': 'Not found'}, status=404)

urlpatterns = [
    path('api/auctions/', auction_list),
    path('api/auctions/<int:auction_id>/bid/', place_bid),
    path('api/auctions/<int:auction_id>/finalize/', finalize_auction),
]
