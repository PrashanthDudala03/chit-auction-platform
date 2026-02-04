from django.urls import path
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

chits = []

@csrf_exempt
def chit_list(request):
    if request.method == 'GET':
        return JsonResponse({'chits': chits})
    if request.method == 'POST':
        data = json.loads(request.body)
        chit = {
            'id': len(chits) + 1,
            'name': data.get('name'),
            'total_members': data.get('total_members', 10),
            'monthly_contribution': data.get('monthly_contribution', 1000),
            'duration_months': data.get('duration_months', 10),
            'status': 'active',
            'current_month': 0
        }
        chits.append(chit)
        return JsonResponse(chit, status=201)

urlpatterns = [
    path('api/chits/', chit_list),
]
