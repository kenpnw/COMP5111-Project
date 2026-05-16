from django.db.models import Sum, F, Value, DecimalField  # <--- 1. 确保引入了 Value 和 DecimalField
from django.db.models.functions import TruncDate, Coalesce
from rest_framework import status
from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import (
    Product, Supplier, Employee, Customer, ProductSupplier,
    PurchaseOrder, PurchaseOrderItem, SalesOrder, SalesOrderItem
)
from .serializers import MyTokenObtainPairSerializer
from .serializers import (
    ProductSerializer, SupplierSerializer, EmployeeSerializer, CustomerSerializer,
    ProductSupplierSerializer, PurchaseOrderSerializer, PurchaseOrderItemSerializer,
    SalesOrderSerializer, SalesOrderItemSerializer
)
from .services import AIService


class MyTokenObtainPairView(TokenObtainPairView):
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口
    serializer_class = MyTokenObtainPairSerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by('-product_id')
    serializer_class = ProductSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口
    # permission_classes = [IsAuthenticated]


class SupplierViewSet(viewsets.ModelViewSet):
    queryset = Supplier.objects.all().order_by('-supplier_id')
    serializer_class = SupplierSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口


class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all().order_by('-employee_id')
    serializer_class = EmployeeSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口


class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all().order_by('-customer_id')
    serializer_class = CustomerSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口


class ProductSupplierViewSet(viewsets.ModelViewSet):
    queryset = ProductSupplier.objects.all().order_by('product', 'supplier')
    serializer_class = ProductSupplierSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口


class PurchaseOrderViewSet(viewsets.ModelViewSet):
    queryset = PurchaseOrder.objects.all().order_by('-po_id')
    serializer_class = PurchaseOrderSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口


class PurchaseOrderItemViewSet(viewsets.ModelViewSet):
    queryset = PurchaseOrderItem.objects.all().order_by('-poi_id')
    serializer_class = PurchaseOrderItemSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口


class SalesOrderViewSet(viewsets.ModelViewSet):
    queryset = SalesOrder.objects.all().order_by('-so_id')
    serializer_class = SalesOrderSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口


class SalesOrderItemViewSet(viewsets.ModelViewSet):
    queryset = SalesOrderItem.objects.all().order_by('-soi_id')
    serializer_class = SalesOrderItemSerializer
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口


class ChatBotView(APIView):
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口
    def post(self, request):
        user_message = request.data.get('message')
        if not user_message:
            return Response({"error": "Please provide a 'message'."}, status=status.HTTP_400_BAD_REQUEST)

        ai_service = AIService()
        answer = ai_service.ask_deepseek(user_message)

        return Response({
            "question": user_message,
            "answer": answer
        })


class DashboardStatsView(APIView):
    permission_classes = (AllowAny,)  # 允许任何人访问登录接口
    def get(self, request):
        # 1. 库存预警雷达 (筛选库存 < 10 的商品)
        # 字段来源: Product.product_name, Product.current_stock
        low_stock_data = Product.objects.filter(current_stock__lt=10).values(
            'product_name', 'current_stock'
        ).order_by('current_stock')

        # 2. 库存资金占用 (库存数量 * 进货价)
        # 字段来源: Product.purchase_price
        # 注意：purchase_price 可能为空，使用 Coalesce 处理为 0
        inventory_value_data = Product.objects.annotate(
            total_value=F('current_stock') * Coalesce(
                F('purchase_price'),
                Value(0, output_field=DecimalField())  # 强制将 0 视为 Decimal
            )
        ).values('product_name', 'total_value').order_by('-total_value')[:10]

        # 3. 销售趋势图 (按天统计销售额)
        # 字段来源: SalesOrderItem.created_time, qty, unit_price
        sales_trend_data = SalesOrderItem.objects.annotate(
            date=TruncDate('created_time')
        ).values('date').annotate(
            total_revenue=Sum(F('qty') * F('unit_price'))
        ).order_by('date')

        # 4. 热销产品排行榜 (按销量统计)
        # 字段来源: SalesOrderItem 关联 Product
        top_selling_data = SalesOrderItem.objects.values(
            'product__product_name'
        ).annotate(
            total_sold=Sum('qty')
        ).order_by('-total_sold')[:10]

        return Response({
            "low_stock": list(low_stock_data),
            "inventory_val": list(inventory_value_data),
            "sales_trend": list(sales_trend_data),
            "top_products": list(top_selling_data)
        })
