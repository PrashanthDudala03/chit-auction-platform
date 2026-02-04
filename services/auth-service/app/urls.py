from django.urls import path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

users = []

@csrf_exempt
def register(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        user = {'id': len(users) + 1, 'email': data.get('email'), 'name': data.get('name', '')}
        users.append(user)
        return JsonResponse({'message': 'User registered', 'user': user}, status=201)
    return JsonResponse({'users': users})

@csrf_exempt
def login(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        return JsonResponse({
            'access': 'fake-jwt-token-12345',
            'refresh': 'fake-refresh-token',
            'user': {'id': 1, 'email': data.get('email', 'test@test.com'), 'role': 'admin'}
        })
    return JsonResponse({'error': 'Method not allowed'}, status=405)

urlpatterns = [
    path('api/auth/register/', register),
    path('api/auth/login/', login),
]
