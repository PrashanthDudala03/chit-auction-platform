from decimal import Decimal
from django.utils import timezone
from django.db import transaction
from .models import Auction, Bid, AuctionStatus

class AuctionEngine:
    def __init__(self, auction_obj):
        self.auction = auction_obj
    
    @transaction.atomic
    def place_bid(self, user_id, bid_amount):
        if self.auction.status != AuctionStatus.ACTIVE:
            raise ValueError('Auction is not active')
        
        bid = Bid.objects.create(
            auction=self.auction,
            user_id=user_id,
            bid_amount=Decimal(str(bid_amount))
        )
        
        highest_bid = self.auction.bids.order_by('-bid_amount').first()
        self.auction.bids.update(is_winning=False)
        if highest_bid:
            highest_bid.is_winning = True
            highest_bid.save()
        
        return {'bid_id': bid.id, 'is_winning': bid.is_winning}
    
    @transaction.atomic
    def close_auction(self, commission_percentage):
        winning_bid = self.auction.bids.filter(is_winning=True).first()
        if not winning_bid:
            raise ValueError('No bids placed')
        
        discount = winning_bid.bid_amount
        commission = discount * (Decimal(str(commission_percentage)) / Decimal('100'))
        surplus = discount - commission
        net_payout = self.auction.total_pool - discount
        
        self.auction.winning_bid = winning_bid.bid_amount
        self.auction.winner_user_id = winning_bid.user_id
        self.auction.commission_deducted = commission
        self.auction.net_payout = net_payout
        self.auction.surplus_generated = surplus
        self.auction.status = AuctionStatus.CLOSED
        self.auction.save()
        
        return {'winner_user_id': winning_bid.user_id, 'net_payout': str(net_payout)}
