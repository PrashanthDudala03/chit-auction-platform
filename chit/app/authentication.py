from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed
from django.contrib.auth.models import AnonymousUser
import jwt
from django.conf import settings

class MicroserviceJWTAuthentication(BaseAuthentication):
    """
    JWT Authentication for microservices that don't have access to the users database.
    Validates the JWT token and creates an in-memory user object.
    """
    
    def authenticate(self, request):
        auth_header = request.headers.get('Authorization')
        
        if not auth_header or not auth_header.startswith('Bearer '):
            return None
        
        token = auth_header.split(' ')[1]
        
        try:
            # Decode and validate the JWT token
            payload = jwt.decode(
                token,
                settings.SECRET_KEY,
                algorithms=['HS256']
            )
            
            # Create a simple user object from the token payload
            user = type('User', (), {
                'id': payload.get('user_id'),
                'is_authenticated': True,
                'is_anonymous': False,
                'role': payload.get('role', 'user')
            })()
            
            return (user, None)
            
        except jwt.ExpiredSignatureError:
            raise AuthenticationFailed('Token has expired')
        except jwt.InvalidTokenError:
            raise AuthenticationFailed('Invalid token')
        except Exception as e:
            raise AuthenticationFailed(f'Authentication failed: {str(e)}')
