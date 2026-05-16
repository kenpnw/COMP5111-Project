from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    MyTokenObtainPairView,
    ProductViewSet, SupplierViewSet, EmployeeViewSet, CustomerViewSet,
    ProductSupplierViewSet, PurchaseOrderViewSet, PurchaseOrderItemViewSet,
    SalesOrderViewSet, SalesOrderItemViewSet,
    ChatBotView, DashboardStatsView
)

router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'suppliers', SupplierViewSet)
router.register(r'employees', EmployeeViewSet)
router.register(r'customers', CustomerViewSet)
router.register(r'product-suppliers', ProductSupplierViewSet)
router.register(r'purchase-orders', PurchaseOrderViewSet)
router.register(r'purchase-order-items', PurchaseOrderItemViewSet)
router.register(r'sales-orders', SalesOrderViewSet)
router.register(r'sales-order-items', SalesOrderItemViewSet)

urlpatterns = [
    path('', include(router.urls)),

    # === 认证接口 ===
    path('auth/login/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),  # 登录
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),  # 刷新Token

    # === 业务接口 ===
    path('chat/', ChatBotView.as_view(), name='chat'),
    path('dashboard/stats/', DashboardStatsView.as_view(), name='dashboard_stats'),
]
