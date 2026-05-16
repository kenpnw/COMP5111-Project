// src/Interface.jsx

// 1. API 基础地址
export const API_BASE_URL = 'http://192.168.5.11:8000/api';

// 2. 核心配置映射
export const TAB_CONFIG = {
    products: {
        title: 'Product Inventory',
        icon: '📦',
        endpoint: '/products/',
        idKey: 'product_id',
        columns: [
            { label: 'ID', key: 'product_id' },
            { label: 'Product Name', key: 'product_name' },
            { label: 'Unit', key: 'unit' },
            { label: 'Purchase Price', key: 'purchase_price', render: (val) => `¥${val}` },
            { label: 'Retail Price', key: 'retail_price', render: (val) => `¥${val}` },
            { label: 'Stock', key: 'current_stock' },
        ]
    },
    suppliers: {
        title: 'Supplier Management',
        icon: '🚚',
        endpoint: '/suppliers/',
        idKey: 'supplier_id',
        columns: [
            { label: 'ID', key: 'supplier_id' },
            { label: 'Supplier Name', key: 'supplier_name' },
            { label: 'Contact', key: 'contact_name' },
            { label: 'Phone', key: 'phone' },
            { label: 'Email', key: 'email' },
            { label: 'Address', key: 'address' }
        ]
    },
    employees: {
        title: 'Employee Roster',
        icon: '👥',
        endpoint: '/employees/',
        idKey: 'employee_id',
        columns: [
            { label: 'Emp No.', key: 'emp_no' },
            { label: 'Name', key: 'full_name' },
            { label: 'Role', key: 'role', render: (val) => <span className={`badge ${val === 'manager' ? 'badge-manager' : ''}`}>{val ? val.toUpperCase() : ''}</span> },
            { label: 'Phone', key: 'phone' },
            { label: 'Email', key: 'email' },
            { label: 'Status', key: 'is_active', render: (val) => val === 1 ? <span className="badge badge-active">Active</span> : <span className="badge badge-inactive">Inactive</span> },
            { label: 'Hired Date', key: 'hired_at' },
        ]
    },
    customers: {
        title: 'Customer Database',
        icon: '👤',
        endpoint: '/customers/',
        idKey: 'customer_id',
        columns: [
            { label: 'ID', key: 'customer_id' },
            { label: 'Customer Name', key: 'customer_name' },
            { label: 'Phone', key: 'phone' },
            { label: 'Email', key: 'email' }
        ]
    },
    productSuppliers: {
        title: 'Supply Chain Links',
        icon: '🔗',
        endpoint: '/product-suppliers/',
        idKey: 'id',
        columns: [
            { label: 'Link ID', key: 'id' },
            { label: 'Product ID', key: 'product' },
            { label: 'Supplier ID', key: 'supplier' },
            { label: 'Lead Time', key: 'lead_time_days', render: (val) => `${val} Days` },
            { label: 'Min Order', key: 'min_order_qty' },
            { label: 'Last Price', key: 'last_purchase_price', render: (val) => `¥${val}` }
        ]
    },
    purchaseOrders: {
        title: 'Purchase Orders',
        icon: '🧾',
        endpoint: '/purchase-orders/',
        idKey: 'po_id',
        columns: [
            { label: 'PO ID', key: 'po_id' },
            { label: 'Supplier ID', key: 'supplier' },
            { label: 'Employee ID', key: 'employee' },
            { label: 'Note', key: 'note' },
            { label: 'Created Time', key: 'created_time', render: (val) => new Date(val).toLocaleString() }
        ]
    },
    purchaseOrderItems: {
        title: 'PO Items',
        icon: '📝',
        endpoint: '/purchase-order-items/',
        idKey: 'poi_id',
        columns: [
            { label: 'Item ID', key: 'poi_id' },
            { label: 'PO ID', key: 'po' },
            { label: 'Product ID', key: 'product' },
            { label: 'Quantity', key: 'qty' },
            { label: 'Unit Price', key: 'unit_price', render: (val) => `¥${val}` },
            { label: 'Note', key: 'note' }
        ]
    },
    salesOrders: {
        title: 'Sales Orders',
        icon: '🛍️',
        endpoint: '/sales-orders/',
        idKey: 'so_id',
        columns: [
            { label: 'SO ID', key: 'so_id' },
            { label: 'Customer ID', key: 'customer', render: (val) => val || 'Walk-in (散客)' },
            { label: 'Employee ID', key: 'employee' },
            { label: 'Note', key: 'note' },
            { label: 'Created Time', key: 'created_time', render: (val) => new Date(val).toLocaleString() }
        ]
    },
    // [!!] 新增 Sales Order Items 配置
    salesOrderItems: {
        title: 'SO Items',
        icon: '🛒', // 使用购物车图标
        endpoint: '/sales-order-items/', //
        idKey: 'soi_id', //
        columns: [
            { label: 'Item ID', key: 'soi_id' }, //
            { label: 'SO ID', key: 'so' }, //
            { label: 'Product ID', key: 'product' }, //
            { label: 'Quantity', key: 'qty' }, //
            { label: 'Unit Price', key: 'unit_price', render: (val) => `¥${val}` }, //
            { label: 'Note', key: 'note' }, //
            { label: 'Created Time', key: 'created_time', render: (val) => new Date(val).toLocaleString() } //
        ]
    }
};

// 3. API 方法封装
export const API = {
    /**
     * Get list data
     */
    getAll: async (endpoint) => {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        });
        if (!response.ok) throw new Error(`Server Error: ${response.status}`);

        const json = await response.json();
        if (json.results && Array.isArray(json.results)) return json.results;
        return json;
    },

    /**
     * Create new item
     */
    createItem: async (endpoint, data) => {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (!response.ok && response.status !== 201) {
            const errorText = await response.text();
            throw new Error(errorText || 'Create failed');
        }
        return await response.json();
    },

    /**
     * [NEW] Update existing item
     */
    updateItem: async (endpoint, id, data) => {
        const response = await fetch(`${API_BASE_URL}${endpoint}${id}/`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Update failed');
        }
        return await response.json();
    },

    /**
     * Delete item
     */
    deleteItem: async (endpoint, id) => {
        const response = await fetch(`${API_BASE_URL}${endpoint}${id}/`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
        });

        if (!response.ok && response.status !== 204) {
            const errorText = await response.text();
            throw new Error(errorText || 'Delete failed');
        }
        return true;
    }
};