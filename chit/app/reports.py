from django.urls import path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db import connection
import json
from datetime import datetime, timedelta

def execute_sql(sql, params=None):
    with connection.cursor() as cursor:
        cursor.execute(sql, params or [])
        if cursor.description:
            columns = [col[0] for col in cursor.description]
            return [dict(zip(columns, row)) for row in cursor.fetchall()]
        return []

@csrf_exempt
def financial_report(request):
    if request.method == 'GET':
        # Total Revenue
        revenue_sql = '''
            SELECT 
                SUM(cf.total_amount * cf.commission_percentage / 100) as total_commission,
                COUNT(DISTINCT cf.id) as total_chits,
                COUNT(DISTINCT cm.user_id) as total_members,
                SUM(cp.amount_paid) as total_collected
            FROM chit_funds cf
            LEFT JOIN chit_members cm ON cf.id = cm.chit_fund_id
            LEFT JOIN chit_payments cp ON cm.id = cp.member_id
            WHERE cf.status IN ('active', 'completed')
        '''
        revenue = execute_sql(revenue_sql)
        
        # Monthly breakdown
        monthly_sql = '''
            SELECT 
                DATE_TRUNC('month', cp.payment_date) as month,
                SUM(cp.amount_paid) as revenue,
                COUNT(*) as payment_count
            FROM chit_payments cp
            WHERE cp.payment_date >= NOW() - INTERVAL '6 months'
            GROUP BY DATE_TRUNC('month', cp.payment_date)
            ORDER BY month DESC
        '''
        monthly = execute_sql(monthly_sql)
        
        # Outstanding payments
        outstanding_sql = '''
            SELECT 
                cf.id as chit_id,
                cf.name as chit_name,
                cm.user_id,
                cf.monthly_installment,
                cf.current_month,
                COALESCE(paid_months.count, 0) as paid_months,
                (cf.current_month - COALESCE(paid_months.count, 0)) as pending_months,
                (cf.current_month - COALESCE(paid_months.count, 0)) * cf.monthly_installment as outstanding_amount
            FROM chit_funds cf
            JOIN chit_members cm ON cf.id = cm.chit_fund_id
            LEFT JOIN (
                SELECT member_id, COUNT(DISTINCT month_number) as count
                FROM chit_payments
                GROUP BY member_id
            ) paid_months ON cm.id = paid_months.member_id
            WHERE cf.status = 'active' AND (cf.current_month - COALESCE(paid_months.count, 0)) > 0
        '''
        outstanding = execute_sql(outstanding_sql)
        
        return JsonResponse({
            'revenue_summary': revenue[0] if revenue else {},
            'monthly_breakdown': monthly,
            'outstanding_payments': outstanding,
            'generated_at': datetime.now().isoformat()
        })
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def member_report(request):
    if request.method == 'GET':
        # Active vs Inactive
        status_sql = '''
            SELECT 
                cm.is_active,
                COUNT(*) as count
            FROM chit_members cm
            GROUP BY cm.is_active
        '''
        status = execute_sql(status_sql)
        
        # Top performers (by payments)
        top_performers_sql = '''
            SELECT 
                cm.user_id,
                COUNT(cp.id) as payments_made,
                SUM(cp.amount_paid) as total_paid,
                mcs.score as credit_score
            FROM chit_members cm
            LEFT JOIN chit_payments cp ON cm.id = cp.member_id
            LEFT JOIN member_credit_scores mcs ON cm.user_id = mcs.user_id
            GROUP BY cm.user_id, mcs.score
            ORDER BY total_paid DESC
            LIMIT 10
        '''
        top_performers = execute_sql(top_performers_sql)
        
        # Defaulters
        defaulters_sql = '''
            SELECT 
                cm.user_id,
                cf.name as chit_name,
                cf.monthly_installment,
                cf.current_month,
                COALESCE(paid.count, 0) as paid_months,
                (cf.current_month - COALESCE(paid.count, 0)) as missed_months
            FROM chit_members cm
            JOIN chit_funds cf ON cm.chit_fund_id = cf.id
            LEFT JOIN (
                SELECT member_id, COUNT(*) as count
                FROM chit_payments
                GROUP BY member_id
            ) paid ON cm.id = paid.member_id
            WHERE cf.status = 'active' 
            AND (cf.current_month - COALESCE(paid.count, 0)) > 2
        '''
        defaulters = execute_sql(defaulters_sql)
        
        return JsonResponse({
            'member_status': status,
            'top_performers': top_performers,
            'defaulters': defaulters,
            'generated_at': datetime.now().isoformat()
        })
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def chit_performance(request):
    if request.method == 'GET':
        performance_sql = '''
            SELECT 
                cf.id,
                cf.name,
                cf.status,
                cf.total_amount,
                cf.total_members,
                COUNT(DISTINCT cm.id) as joined_members,
                COUNT(DISTINCT cp.id) as total_payments,
                SUM(cp.amount_paid) as collected_amount,
                cf.accumulated_surplus,
                ROUND((COUNT(DISTINCT cm.id)::DECIMAL / cf.total_members * 100), 2) as fill_rate,
                ROUND((cf.current_month::DECIMAL / cf.duration_months * 100), 2) as completion_rate
            FROM chit_funds cf
            LEFT JOIN chit_members cm ON cf.id = cm.chit_fund_id AND cm.is_active = TRUE
            LEFT JOIN chit_payments cp ON cm.id = cp.member_id
            GROUP BY cf.id
            ORDER BY cf.created_at DESC
        '''
        performance = execute_sql(performance_sql)
        
        return JsonResponse({
            'chit_performance': performance,
            'generated_at': datetime.now().isoformat()
        })
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

urlpatterns = [
    path('api/reports/financial/', financial_report),
    path('api/reports/members/', member_report),
    path('api/reports/chits/', chit_performance),
]
