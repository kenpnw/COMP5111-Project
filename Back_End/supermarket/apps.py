from django.apps import AppConfig


class SupermarketConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "supermarket"

    def ready(self):
        """应用启动时注册信号处理"""
        import supermarket.signals
