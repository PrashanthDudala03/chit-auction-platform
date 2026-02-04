from django.core.management.base import BaseCommand
from django.db import connection
from django.db.utils import OperationalError, ProgrammingError

class Command(BaseCommand):
    help = 'Seeds the database with default users'

    def handle(self, *args, **kwargs):
        try:
            from app.models import User
            
            self.stdout.write(self.style.WARNING('🌱 Starting database seeding...'))
            
            try:
                user_count = User.objects.count()
                self.stdout.write(self.style.SUCCESS(f'✅ Database ready. Current users: {user_count}'))
            except (OperationalError, ProgrammingError) as e:
                self.stdout.write(self.style.ERROR(f'❌ Users table not ready: {str(e)}'))
                self.stdout.write(self.style.WARNING('⚠️  Skipping seed - will retry later'))
                return

            if not User.objects.filter(email='admin@chit.com').exists():
                try:
                    admin = User.objects.create_user(
                        username='admin',
                        email='admin@chit.com',
                        password='admin123',
                        phone='9876543210',
                        role='admin',
                        is_staff=True,
                        is_superuser=True
                    )
                    self.stdout.write(self.style.SUCCESS('✅ Admin user created: admin@chit.com / admin123'))
                except Exception as e:
                    self.stdout.write(self.style.ERROR(f'❌ Failed to create admin: {str(e)}'))
            else:
                self.stdout.write(self.style.WARNING('⚠️  Admin user already exists'))

            if not User.objects.filter(email='user@chit.com').exists():
                try:
                    user = User.objects.create_user(
                        username='user',
                        email='user@chit.com',
                        password='user123',
                        phone='9876543211',
                        role='user'
                    )
                    self.stdout.write(self.style.SUCCESS('✅ Regular user created: user@chit.com / user123'))
                except Exception as e:
                    self.stdout.write(self.style.ERROR(f'❌ Failed to create user: {str(e)}'))
            else:
                self.stdout.write(self.style.WARNING('⚠️  Regular user already exists'))

            self.stdout.write(self.style.SUCCESS('\n🎯 Seed data complete!'))

        except Exception as e:
            self.stdout.write(self.style.ERROR(f'❌ Unexpected error: {str(e)}'))
