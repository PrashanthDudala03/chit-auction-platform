from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import ChitFund, ChitMember, ChitTransaction
from .serializers import ChitFundSerializer, ChitMemberSerializer, ChitTransactionSerializer
from .lucky_draw import LuckyDrawEngine

class ChitFundViewSet(viewsets.ModelViewSet):
    queryset = ChitFund.objects.all()
    permission_classes = [AllowAny]  # TEMPORARY - for testing
    serializer_class = ChitFundSerializer

    def retrieve(self, request, pk=None):
        chit = self.get_object()
        user_id = getattr(request.user, 'id', 1)  # Default to user 1 if not authenticated
        is_admin = getattr(request.user, 'role', 'admin') == 'admin'

        data = chit.get_summary()
        data['permissions'] = chit.get_permissions(user_id, is_admin)
        return Response(data)

    def list(self, request):
        chits = self.get_queryset()
        user_id = getattr(request.user, 'id', 1)
        is_admin = getattr(request.user, 'role', 'admin') == 'admin'

        results = []
        for chit in chits:
            summary = chit.get_summary()
            summary['permissions'] = chit.get_permissions(user_id, is_admin)
            results.append(summary)

        return Response(results)

    @action(detail=True, methods=['post'])
    def run_lucky_draw(self, request, pk=None):
        chit = self.get_object()
        try:
            engine = LuckyDrawEngine(chit)
            result = engine.execute_draw(1)  # Using default user_id
            return Response(result)
        except ValueError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def start_chit(self, request, pk=None):
        chit = self.get_object()
        if chit.status != 'pending':
            return Response({'error': 'Already started'}, status=status.HTTP_400_BAD_REQUEST)

        chit.status = 'active'
        chit.current_month = 1
        chit.save()
        return Response({'success': True})

    @action(detail=True, methods=['post'])
    def join(self, request, pk=None):
        chit = self.get_object()
        user_id = getattr(request.user, 'id', 1)

        if chit.members.filter(user_id=user_id).exists():
            return Response({'error': 'Already a member'}, status=status.HTTP_400_BAD_REQUEST)

        member = ChitMember.objects.create(chit_fund=chit, user_id=user_id)
        return Response(ChitMemberSerializer(member).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['get'])
    def members(self, request, pk=None):
        chit = self.get_object()
        members = chit.members.all()
        return Response(ChitMemberSerializer(members, many=True).data)

    @action(detail=True, methods=['get'])
    def transactions(self, request, pk=None):
        chit = self.get_object()
        txns = chit.transactions.all()
        return Response(ChitTransactionSerializer(txns, many=True).data)
