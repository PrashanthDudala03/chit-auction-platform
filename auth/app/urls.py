from django.urls import path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from django.db import connection

def execute_sql(sql, params=None):
    with connection.cursor() as cursor:
        cursor.execute(sql, params or [])
        if cursor.description:
            columns = [col[0] for col in cursor.description]
            return [dict(zip(columns, row)) for row in cursor.fetchall()]
        return []

@csrf_exempt
def api(request):
    return JsonResponse({'message': 'Auth API', 'version': '1.0'})

@csrf_exempt
def login(request):
    if request.method == 'POST':
        body = json.loads(request.body)
        email = body.get('email')
        password = body.get('password')
        
        sql = 'SELECT * FROM users WHERE email = %s'
        users = execute_sql(sql, [email])
        
        if users and users[0]['password'] == password:
            user = users[0]
            return JsonResponse({
                'success': True,
                'token': 'mock_token_' + str(user['id']),
                'user': {
                    'id': user['id'],
                    'email': user['email'],
                    'username': user['username'],
                    'role': user['role'],
                    'permissions': ['view_chit', 'join_chit', 'place_bid'] if user['role'] == 'user' else ['all']
                }
            })
        
        return JsonResponse({'error': 'Invalid credentials'}, status=401)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def register(request):
    if request.method == 'POST':
        body = json.loads(request.body)
        name = body.get('name')
        email = body.get('email')
        password = body.get('password')
        
        check_sql = 'SELECT id FROM users WHERE email = %s'
        existing = execute_sql(check_sql, [email])
        
        if existing:
            return JsonResponse({'error': 'Email already exists'}, status=400)
        
        insert_sql = '''
            INSERT INTO users (username, email, password, role, created_at)
            VALUES (%s, %s, %s, %s, NOW())
            RETURNING id, username, email, role
        '''
        
        result = execute_sql(insert_sql, [name, email, password, 'user'])
        
        if result:
            user = result[0]
            return JsonResponse({
                'success': True,
                'token': 'mock_token_' + str(user['id']),
                'user': {
                    'id': user['id'],
                    'email': user['email'],
                    'username': user['username'],
                    'role': user['role'],
                    'permissions': ['view_chit', 'join_chit', 'place_bid']
                }
            }, status=201)
        
        return JsonResponse({'error': 'Registration failed'}, status=500)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def logout(request):
    if request.method == 'POST':
        return JsonResponse({'success': True, 'message': 'Logged out successfully'})
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

urlpatterns = [
    path('api/', api),
    path('api/login/', login),
    path('api/register/', register),
    path('api/logout/', logout),
]
