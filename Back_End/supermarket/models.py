from django.contrib.auth.models import User
from django.db import models


class Product(models.Model):
    product_id = models.BigAutoField(primary_key=True)
    product_name = models.CharField(max_length=256)
    unit = models.CharField(max_length=32, default='bag')
    purchase_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    retail_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    current_stock = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    class Meta:
        db_table = 'product'
        verbose_name = 'Product'
        verbose_name_plural = 'Products'


class Supplier(models.Model):
    supplier_id = models.BigAutoField(primary_key=True)
    supplier_name = models.CharField(max_length=256, unique=True)
    contact_name = models.CharField(max_length=128, null=True, blank=True)
    phone = models.CharField(max_length=64, null=True, blank=True)
    email = models.CharField(max_length=128, null=True, blank=True)
    address = models.CharField(max_length=512, null=True, blank=True)

    class Meta:
        db_table = 'supplier'
        verbose_name = 'Supplier'
        verbose_name_plural = 'Suppliers'


class Employee(models.Model):
    employee_id = models.BigAutoField(primary_key=True)
    emp_no = models.CharField(max_length=64, unique=True)
    full_name = models.CharField(max_length=128)
    phone = models.CharField(max_length=64, null=True, blank=True)
    email = models.CharField(max_length=128, null=True, blank=True)
    role = models.CharField(max_length=64, default='staff')
    is_active = models.SmallIntegerField(default=1)
    hired_at = models.DateField(null=True, blank=True)

    user = models.OneToOneField(User, on_delete=models.CASCADE, null=True, blank=True, related_name='employee_profile')

    class Meta:
        db_table = 'employee'
        verbose_name = 'Employee'
        verbose_name_plural = 'Employees'


class Customer(models.Model):
    customer_id = models.BigAutoField(primary_key=True)
    customer_name = models.CharField(max_length=128)
    phone = models.CharField(max_length=64, null=True, blank=True)
    email = models.CharField(max_length=128, null=True, blank=True)

    class Meta:
        db_table = 'customer'
        verbose_name = 'Customer'
        verbose_name_plural = 'Customers'


class ProductSupplier(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    supplier = models.ForeignKey(Supplier, on_delete=models.CASCADE)
    lead_time_days = models.IntegerField(null=True, blank=True)
    min_order_qty = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    last_purchase_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)

    class Meta:
        db_table = 'product_supplier'
        verbose_name = 'Product-Supplier'
        verbose_name_plural = 'Product-Suppliers'
        constraints = [
            models.UniqueConstraint(
                fields=['product', 'supplier'],
                name='unique_product_supplier'
            )
        ]


class PurchaseOrder(models.Model):
    po_id = models.BigAutoField(primary_key=True)
    supplier = models.ForeignKey(Supplier, on_delete=models.CASCADE)
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    note = models.CharField(max_length=512, null=True, blank=True)
    created_time = models.DateTimeField()

    class Meta:
        db_table = 'purchase_order'
        verbose_name = 'Purchase Order'
        verbose_name_plural = 'Purchase Orders'


class PurchaseOrderItem(models.Model):
    poi_id = models.BigAutoField(primary_key=True)
    po = models.ForeignKey(PurchaseOrder, on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    qty = models.DecimalField(max_digits=10, decimal_places=2)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    note = models.CharField(max_length=256, null=True, blank=True)

    class Meta:
        db_table = 'purchase_order_item'
        verbose_name = 'Purchase Order Item'
        verbose_name_plural = 'Purchase Order Items'
        constraints = [
            models.CheckConstraint(check=models.Q(qty__gt=0), name='check_poi_qty_gt_0'),
            models.CheckConstraint(check=models.Q(unit_price__gte=0), name='check_poi_price_gte_0'),
        ]


class SalesOrder(models.Model):
    so_id = models.BigAutoField(primary_key=True)
    customer = models.ForeignKey(Customer, on_delete=models.SET_NULL, null=True, blank=True)
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    note = models.CharField(max_length=512, null=True, blank=True)
    created_time = models.DateTimeField()

    class Meta:
        db_table = 'sales_order'
        verbose_name = 'Sales Order'
        verbose_name_plural = 'Sales Orders'


class SalesOrderItem(models.Model):
    soi_id = models.BigAutoField(primary_key=True)
    so = models.ForeignKey(SalesOrder, on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    qty = models.DecimalField(max_digits=10, decimal_places=2)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    note = models.CharField(max_length=256, null=True, blank=True)
    created_time = models.DateTimeField()

    class Meta:
        db_table = 'sales_order_item'
        verbose_name = 'Sales Order Item'
        verbose_name_plural = 'Sales Order Items'
        constraints = [
            models.CheckConstraint(check=models.Q(qty__gt=0), name='check_soi_qty_gt_0'),
            models.CheckConstraint(check=models.Q(unit_price__gte=0), name='check_soi_price_gte_0'),
        ]
