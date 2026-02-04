import random
from decimal import Decimal
from .models import ChitFund, ChitMember, ChitTransaction, ChitEvent, ChitType

class LuckyDrawEngine:
    def __init__(self, chit_fund):
        self.chit = chit_fund
        if self.chit.chit_type != ChitType.LUCKY_DRAW:
            raise ValueError('This chit is not a Lucky Draw type')
    
    def execute_draw(self, executed_by_user_id):
        eligible_members = list(self.chit.members.filter(has_won=False, is_active=True))
        if not eligible_members:
            raise ValueError('No eligible members')
        
        winner = random.choice(eligible_members)
        commission = self.chit.total_amount * (self.chit.commission_percentage / Decimal('100'))
        payout_amount = self.chit.total_amount - commission
        
        winner.has_won = True
        winner.won_month = self.chit.current_month
        winner.won_amount = payout_amount
        winner.win_method = 'lucky_draw'
        winner.calculate_obligation()
        winner.save()
        
        ChitTransaction.objects.create(
            chit_fund=self.chit,
            user_id=winner.user_id,
            amount=payout_amount,
            transaction_type='win_payout',
            month_number=self.chit.current_month,
            description=f'Lucky draw winner for month {self.chit.current_month}'
        )
        
        ChitEvent.objects.create(
            chit_fund=self.chit,
            event_type='lucky_draw_executed',
            triggered_by_user_id=executed_by_user_id,
            description=f'Winner: User {winner.user_id}',
            metadata={'winner_user_id': winner.user_id, 'payout': str(payout_amount)}
        )
        
        return {'winner_user_id': winner.user_id, 'payout_amount': str(payout_amount)}
