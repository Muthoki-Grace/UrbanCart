
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.shortcuts import render
from .models import Product
import json


def home(request):
    return render(request, 'index.html')



@csrf_exempt
def upload_product(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)

            product = Product.objects.create(
                name=data.get('name'),
                quantity=data.get('quantity'),
                price=data.get('price'),
                description=data.get('description')
            )

            return JsonResponse({
                'message': 'Product uploaded successfully!',
                'product_id': product.id
            })

        except Exception as e:
            return JsonResponse({
                'error': str(e)
            }, status=400)

    return JsonResponse({'message': 'Invalid request'}, status=400)
