from django.core.management.base import BaseCommand
from app.models import ChitFund
from decimal import Decimal

class Command(BaseCommand):
    help = 'Seed chit funds data'

    def handle(self, *args, **kwargs):
        self.stdout.write('🌱 Seeding chit funds...')
        
        chits = [
            {
                'name': 'Gold Chit - 10 Lakhs',
                'total_amount': Decimal('1000000'),
                'monthly_installment': Decimal('50000'),
                'duration_months': 20,
                'current_month': 5,
                'total_members': 20,
                'commission_percentage': Decimal('5.00'),
                'status': 'active',
                'created_by_user_id': 1
            },
            {
                'name': 'Silver Chit - 2 Lakhs',
                'total_amount': Decimal('200000'),
                'monthly_installment': Decimal('10000'),
                'duration_months': 20,
                'current_month': 12,
                'total_members': 20,
                'commission_percentage': Decimal('5.00'),
                'status': 'active',
                'created_by_user_id': 1
            },
            {
                'name': 'Business Chit - 5 Lakhs',
                'total_amount': Decimal('500000'),
                'monthly_installment': Decimal('25000'),
                'duration_months': 20,
                'current_month': 3,
                'total_members': 20,
                'commission_percentage': Decimal('4.50'),
                'status': 'active',
                'created_by_user_id': 1
            },
            {
                'name': 'Education Fund - 3 Lakhs',
                'total_amount': Decimal('300000'),
                'monthly_installment': Decimal('15000'),
                'duration_months': 20,
                'current_month': 0,
                'total_members': 20,
                'commission_percentage': Decimal('4.00'),
                'status': 'pending',
                'created_by_user_id': 1
            },
            {
                'name': 'Quick Cash - 1 Lakh',
                'total_amount': Decimal('100000'),
                'monthly_installment': Decimal('5000'),
                'duration_months': 20,
                'current_month': 18,
                'total_members': 20,
                'commission_percentage': Decimal('5.50'),
                'status': 'active',
                'created_by_user_id': 1
            }
        ]
        
        for chit_data in chits:
            chit, created = ChitFund.objects.get_or_create(
                name=chit_data['name'],
                defaults=chit_data
            )
            if created:
                self.stdout.write(f'✅ Created: {chit.name}')
            else:
                self.stdout.write(f'⚠️  Already exists: {chit.name}')
        
        self.stdout.write('🎯 Chit funds seeding complete!')
