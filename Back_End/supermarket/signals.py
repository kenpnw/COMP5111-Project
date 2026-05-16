from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import PurchaseOrderItem, SalesOrderItem, Employee


@receiver(post_save, sender=PurchaseOrderItem)
def update_stock_on_purchase(sender, instance, created, **kwargs):
    """采购订单项目创建/更新时自动增加库存"""
    product = instance.product

    if created:
        # 新创建采购项目：直接增加库存
        product.current_stock += instance.qty
    else:
        # 更新采购项目：计算数量变化并调整库存
        old_instance = PurchaseOrderItem.objects.get(pk=instance.pk)
        quantity_change = instance.qty - old_instance.qty
        product.current_stock += quantity_change

    product.save(update_fields=['current_stock'])


@receiver(post_save, sender=SalesOrderItem)
def update_stock_on_sale(sender, instance, created, **kwargs):
    """销售订单项目创建/更新时自动减少库存"""
    product = instance.product

    if created:
        # 新创建销售项目：直接减少库存
        product.current_stock -= instance.qty
    else:
        # 更新销售项目：计算数量变化并调整库存
        old_instance = SalesOrderItem.objects.get(pk=instance.pk)
        quantity_change = instance.qty - old_instance.qty
        product.current_stock -= quantity_change

    product.save(update_fields=['current_stock'])


@receiver(post_save, sender=Employee)
def create_user_for_employee(sender, instance, created, **kwargs):
    # 只要角色变成了 supervisor，且还没有账号，就创建 (无论是否是新增)
    if instance.role == 'supervisor' and not instance.user:
        user = User.objects.create_user(
            username=instance.emp_no,
            password='123456',
            email=instance.email or ''
        )
        instance.user = user
        instance.save(update_fields=['user'])
