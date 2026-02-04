from rest_framework import serializers
from .models import Auction, Bid

class BidSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bid
        fields = ['id', 'auction', 'user_id', 'bid_amount', 'is_winning', 'created_at']
        read_only_fields = ['id', 'created_at', 'is_winning']

    def validate_bid_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError("Bid amount must be positive")
        return value


class AuctionSerializer(serializers.ModelSerializer):
    bids = BidSerializer(many=True, read_only=True)
    bid_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Auction
        fields = [
            'id', 'chit_fund_id', 'month_number', 'status',
            'starting_bid', 'current_bid', 'winning_bid',
            'winner_id', 'payout_amount', 'start_time', 'end_time',
            'created_at', 'updated_at', 'bids', 'bid_count'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'current_bid', 'winning_bid', 'winner_id']

    def get_bid_count(self, obj):
        return obj.bids.count()

    def validate(self, data):
        if data.get('starting_bid', 0) <= 0:
            raise serializers.ValidationError({"starting_bid": "Starting bid must be positive"})
        return data
