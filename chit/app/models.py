from django.db import models
from django.core.exceptions import ValidationError
from decimal import Decimal
import json

class ChitType(models.TextChoices):
    LUCKY_DRAW = 'lucky_draw', 'Lucky Draw'
    AUCTION = 'auction', 'Auction'

class ChitStatus(models.TextChoices):
    PENDING = 'pending', 'Pending'
    ACTIVE = 'active', 'Active'
    COMPLETED = 'completed', 'Completed'
    CANCELLED = 'cancelled', 'Cancelled'

class ChitFund(models.Model):
    name = models.CharField(max_length=200)
    chit_type = models.CharField(max_length=20, choices=ChitType.choices, default=ChitType.AUCTION)
    status = models.CharField(max_length=20, choices=ChitStatus.choices, default=ChitStatus.PENDING)
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    monthly_installment = models.DecimalField(max_digits=10, decimal_places=2)
    duration_months = models.IntegerField()
    total_members = models.IntegerField()
    commission_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=5.0)
    rules = models.JSONField(default=dict, help_text='Backend-controlled business rules')
    current_month = models.IntegerField(default=0)
    accumulated_surplus = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    created_by_user_id = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f'{self.name} ({self.get_chit_type_display()}) - {self.status}'
    
    @property
    def progress_percentage(self):
        if self.duration_months == 0:
            return 0
        return round((self.current_month / self.duration_months) * 100, 2)
    
    def get_rules(self):
        default_rules = {
            'allow_early_exit': False,
            'allow_multiple_wins': False,
            'auto_deduct_surplus': True,
            'surplus_distribution_method': 'equal',
            'late_payment_penalty_percentage': 2.0,
            'grace_period_days': 3,
        }
        return {**default_rules, **self.rules}
    
    def get_permissions(self, user_id, is_admin=False):
        permissions = {
            'can_view': True,
            'can_join': False,
            'can_leave': False,
            'can_bid': False,
            'can_draw': False,
            'can_edit': False,
            'can_delete': False,
            'can_start': False,
            'can_close': False,
        }
        
        if is_admin:
            permissions['can_edit'] = self.status in [ChitStatus.PENDING, ChitStatus.ACTIVE]
            permissions['can_delete'] = self.status == ChitStatus.PENDING
            permissions['can_start'] = self.status == ChitStatus.PENDING
            permissions['can_close'] = self.status == ChitStatus.ACTIVE
            permissions['can_draw'] = self.status == ChitStatus.ACTIVE and self.chit_type == ChitType.LUCKY_DRAW
        
        is_member = self.members.filter(user_id=user_id).exists()
        
        if is_member:
            member = self.members.get(user_id=user_id)
            permissions['can_leave'] = self.status == ChitStatus.PENDING
            permissions['can_bid'] = (
                self.status == ChitStatus.ACTIVE and
                self.chit_type == ChitType.AUCTION and
                not member.has_won
            )
        else:
            permissions['can_join'] = (
                self.status in [ChitStatus.PENDING, ChitStatus.ACTIVE] and
                self.members.count() < self.total_members
            )
        
        return permissions
    
    def get_summary(self):
        return {
            'id': self.id,
            'name': self.name,
            'type': self.get_chit_type_display(),
            'type_code': self.chit_type,
            'status': self.status,
            'status_display': self.get_status_display(),
            'total_amount': str(self.total_amount),
            'monthly_installment': str(self.monthly_installment),
            'duration_months': self.duration_months,
            'current_month': self.current_month,
            'progress_percentage': self.progress_percentage,
            'total_members': self.total_members,
            'joined_members': self.members.count(),
            'accumulated_surplus': str(self.accumulated_surplus),
            'commission_percentage': str(self.commission_percentage),
            'rules': self.get_rules(),
        }
    
    class Meta:
        db_table = 'chit_funds'
        ordering = ['-created_at']

class ChitMember(models.Model):
    chit_fund = models.ForeignKey(ChitFund, on_delete=models.CASCADE, related_name='members')
    user_id = models.IntegerField()
    has_won = models.BooleanField(default=False)
    won_month = models.IntegerField(null=True, blank=True)
    won_amount = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    win_method = models.CharField(max_length=20, null=True, blank=True)
    total_paid = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    total_receivable = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    remaining_obligation = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    is_active = models.BooleanField(default=True)
    joined_at = models.DateTimeField(auto_now_add=True)
    
    def calculate_obligation(self):
        chit = self.chit_fund
        if self.has_won:
            months_remaining = chit.duration_months - self.won_month
            self.remaining_obligation = Decimal(months_remaining) * chit.monthly_installment
        else:
            months_remaining = chit.duration_months - chit.current_month
            self.remaining_obligation = Decimal(months_remaining) * chit.monthly_installment
        self.save()
        return self.remaining_obligation
    
    class Meta:
        db_table = 'chit_members'
        unique_together = ['chit_fund', 'user_id']

class ChitTransaction(models.Model):
    TRANSACTION_TYPES = [
        ('installment', 'Installment Payment'),
        ('win_payout', 'Win Payout'),
        ('commission', 'Commission Deduction'),
        ('surplus_distribution', 'Surplus Distribution'),
        ('penalty', 'Late Payment Penalty'),
    ]
    
    chit_fund = models.ForeignKey(ChitFund, on_delete=models.CASCADE, related_name='transactions')
    user_id = models.IntegerField()
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    transaction_type = models.CharField(max_length=30, choices=TRANSACTION_TYPES)
    month_number = models.IntegerField()
    description = models.TextField(blank=True)
    metadata = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'chit_transactions'
        ordering = ['-created_at']

class ChitEvent(models.Model):
    EVENT_TYPES = [
        ('created', 'Chit Created'),
        ('started', 'Chit Started'),
        ('auction_opened', 'Auction Opened'),
        ('lucky_draw_executed', 'Lucky Draw Executed'),
        ('winner_selected', 'Winner Selected'),
        ('month_closed', 'Month Closed'),
        ('chit_completed', 'Chit Completed'),
        ('member_joined', 'Member Joined'),
    ]
    
    chit_fund = models.ForeignKey(ChitFund, on_delete=models.CASCADE, related_name='events')
    event_type = models.CharField(max_length=30, choices=EVENT_TYPES)
    triggered_by_user_id = models.IntegerField(null=True, blank=True)
    description = models.TextField()
    metadata = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'chit_events'
        ordering = ['-created_at']
