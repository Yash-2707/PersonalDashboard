from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate 
import json

@csrf_exempt
def login_view(request):
    if request.method != 'POST':
        return JsonResponse({'error' : 'Only POST method allowed'}, status = 405)
    
    data = json.loads(request.body)
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return JsonResponse({
            'success': False,
            'message' : 'Email and password both are required'
        })
    user = authenticate(request , username = email , password = password)
    
    if user is not None:
        return JsonResponse({
            "success" : True,
            'message': 'Login successful'
        })
    else:
        return JsonResponse({
            "success" : False,
            "message" : "Login Failed, Invalid credentials"
        })    

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.models import User
import json

@csrf_exempt
def signin_view(request):
    if request.method != 'POST':
        return JsonResponse(
            {'success': False, 'message': 'Invalid request method'},
            status=405
        )

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse(
            {'success': False, 'message': 'Invalid JSON'},
            status=400
        )

    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return JsonResponse(
            {'success': False, 'message': 'Email and password are required'},
            status=400
        )

    # Check if user already exists
    if User.objects.filter(username=email).exists():
        return JsonResponse(
            {'success': False, 'message': 'User already exists'},
            status=409
        )

    # CREATE USER (password is HASHED here)
    user = User.objects.create_user(
        username=email,
        email=email,
        password=password
    )

    return JsonResponse(
        {'success': True, 'message': 'Signup successful'},
        status=201
    )
