from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import (
    Product, Supplier, Employee, Customer, ProductSupplier,
    PurchaseOrder, PurchaseOrderItem, SalesOrder, SalesOrderItem
)


class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)

        # self.user 是 Django 的 User 实例
        # 通过 related_name='employee_profile' 获取关联的 Employee
        try:
            employee = self.user.employee_profile
            data['employee_info'] = {
                'employee_id': employee.employee_id,
                'full_name': employee.full_name,
                'role': employee.role,
                'emp_no': employee.emp_no
            }
        except AttributeError:
            data['employee_info'] = None
            # 这是一个普通 User，没有关联 Employee 表

        return data


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'


class SupplierSerializer(serializers.ModelSerializer):
    class Meta:
        model = Supplier
        fields = '__all__'


class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = [
            'employee_id', 'emp_no', 'full_name', 'phone',
            'email', 'role', 'is_active', 'hired_at'
        ]


class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = '__all__'


class ProductSupplierSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductSupplier
        fields = '__all__'


class PurchaseOrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = PurchaseOrder
        fields = '__all__'


class PurchaseOrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = PurchaseOrderItem
        fields = '__all__'


class SalesOrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = SalesOrder
        fields = '__all__'


class SalesOrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = SalesOrderItem
        fields = '__all__'

    def validate(self, data):
        """验证销售数量是否超过当前库存"""
        # 获取产品和请求数量
        product = data.get('product', self.instance.product if self.instance else None)
        requested_qty = data.get('qty', self.instance.qty if self.instance else 0)

        if not product:
            return data

        # 处理创建操作
        if self.instance is None:
            if requested_qty > product.current_stock:
                raise serializers.ValidationError(
                    f"库存不足！当前库存: {product.current_stock}, 请求数量: {requested_qty}"
                )

        # 处理更新操作
        else:
            current_qty = self.instance.qty
            additional_qty = requested_qty - current_qty
            if additional_qty > 0 and additional_qty > product.current_stock:
                raise serializers.ValidationError(
                    f"库存不足！当前库存: {product.current_stock}, 还需增加: {additional_qty}"
                )

        return data
