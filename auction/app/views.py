from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Auction, Bid
from .serializers import AuctionSerializer, BidSerializer

class AuctionViewSet(viewsets.ModelViewSet):
    queryset = Auction.objects.all()
    serializer_class = AuctionSerializer
    permission_classes = [AllowAny]

    def destroy(self, request, *args, **kwargs):
        """Delete an auction"""
        instance = self.get_object()
        self.perform_destroy(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=['post'])
    def start(self, request, pk=None):
        """Start an auction"""
        auction = self.get_object()
        auction.status = 'active'
        auction.save()
        return Response({'status': 'Auction started'})

    @action(detail=True, methods=['post'])
    def close(self, request, pk=None):
        """Close an auction"""
        auction = self.get_object()
        auction.status = 'closed'
        auction.save()
        return Response({'status': 'Auction closed'})

class BidViewSet(viewsets.ModelViewSet):
    queryset = Bid.objects.all()
    serializer_class = BidSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Bid.objects.all()
        auction_id = self.request.query_params.get('auction_id', None)
        if auction_id is not None:
            queryset = queryset.filter(auction_id=auction_id)
        return queryset