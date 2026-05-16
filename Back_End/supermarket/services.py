import json
from django.conf import settings
from openai import OpenAI
from django.db.models import F
from .models import Product, Supplier, Employee, SalesOrderItem, PurchaseOrderItem


class AIService:
    def __init__(self):
        # 确保 settings.py 中配置了 DEEPSEEK_API_KEY 和 DEEPSEEK_BASE_URL
        self.client = OpenAI(
            api_key=settings.DEEPSEEK_API_KEY,
            base_url=settings.DEEPSEEK_BASE_URL
        )

    def get_database_summary(self):
        """
        Extracts COMPLETE database records for AI context.
        """
        # 1. Product Inventory (Current Stock)
        products = list(Product.objects.values(
            'product_name', 'unit', 'purchase_price', 'retail_price', 'current_stock'
        ))

        # 2. Suppliers List
        suppliers = list(Supplier.objects.values('supplier_name', 'contact_name', 'phone'))

        # 3. Full Sales History (Detailed Items)
        # 关联查询 Product 和 Employee 表，获取名称而非 ID
        all_sales = list(SalesOrderItem.objects.select_related('product', 'so__employee').all().annotate(
            product_name=F('product__product_name'),
            sales_rep=F('so__employee__full_name'),
            sale_date=F('created_time')
        ).values(
            'soi_id', 'product_name', 'qty', 'unit_price', 'sales_rep', 'sale_date'
        ))

        # 4. Full Purchase History (Restocking)
        # 关联查询 Product 和 Supplier 表 (注意：进货时间在 PurchaseOrder 表中)
        all_purchases = list(PurchaseOrderItem.objects.select_related('product', 'po__supplier').all().annotate(
            product_name=F('product__product_name'),
            supplier_name=F('po__supplier__supplier_name'),
            purchase_date=F('po__created_time')
        ).values(
            'poi_id', 'product_name', 'supplier_name', 'qty', 'unit_price', 'purchase_date'
        ))

        # 5. Employee Roster
        employees = list(Employee.objects.values('full_name', 'role', 'emp_no', 'is_active'))

        # Construct the full context package
        data_context = {
            "inventory_status": products,
            "supplier_directory": suppliers,
            "employee_roster": employees,
            "sales_history_log": all_sales,  # 包含所有销售记录
            "purchase_history_log": all_purchases  # 包含所有进货记录
        }

        # Use default=str to handle DateTime objects automatically
        return json.dumps(data_context, default=str, ensure_ascii=False)

    def ask_deepseek(self, user_question):
        """
        Sends the complete dataset and English prompt to DeepSeek.
        """
        db_context = self.get_database_summary()

        # Updated System Prompt in English
        system_prompt = f"""
        You are an intelligent Data Analysis Assistant for a Supermarket Management System.
        You have access to the FULL real-time database snapshot in JSON format below:

        === DATABASE CONTEXT START ===
        {db_context}
        === DATABASE CONTEXT END ===

        Your Instructions:
        1. **Role**: Act as a professional business analyst.
        2. **Analysis**: Answer the user's question based ONLY on the provided database context.
        3. **Stock Warnings**: If you detect any product with 'current_stock' < 10, explicitly warn the user in your response.
        4. **Formatting**: 
           - Keep financial figures to 2 decimal places.
           - Use bullet points for lists.
           - Be concise but insightful.
        5. **Calculations**: If asked about total revenue or profit, calculate it dynamically based on the 'sales_history_log' provided (qty * unit_price).

        Now, please answer the user's question.
        """

        try:
            response = self.client.chat.completions.create(
                model="deepseek-chat",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_question},
                ],
                temperature=0.1,  # Low temperature for factual accuracy
                stream=False
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"AI Service Error: {str(e)}"