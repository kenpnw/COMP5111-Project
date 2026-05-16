CREATE TABLE product (
  product_id BIGINT NOT NULL,
  product_name VARCHAR(256) NOT NULL,
  unit VARCHAR(32) NOT NULL DEFAULT 'bag',
  purchase_price DECIMAL(10,2),
  retail_price DECIMAL(10,2),
  current_stock DECIMAL(10,2) NOT NULL DEFAULT 0,
  PRIMARY KEY (product_id)
);

CREATE TABLE supplier (
  supplier_id BIGINT NOT NULL,
  supplier_name VARCHAR(256) NOT NULL,
  contact_name VARCHAR(128),
  phone VARCHAR(64),
  email VARCHAR(128),
  address VARCHAR(512),
  PRIMARY KEY (supplier_id),
  UNIQUE (supplier_name)
);

CREATE TABLE employee (
  employee_id BIGINT NOT NULL,
  emp_no VARCHAR(64) NOT NULL,
  full_name VARCHAR(128) NOT NULL,
  phone VARCHAR(64),
  email VARCHAR(128),
  role VARCHAR(64) NOT NULL DEFAULT 'staff',
  is_active TINYINT NOT NULL DEFAULT 1,
  hired_at DATE,
  PRIMARY KEY (employee_id),
  UNIQUE (emp_no)
);

CREATE TABLE customer (
  customer_id BIGINT NOT NULL,
  customer_name VARCHAR(128) NOT NULL,
  phone VARCHAR(64),
  email VARCHAR(128),
  PRIMARY KEY (customer_id)
);

CREATE TABLE product_supplier (
  product_id BIGINT NOT NULL,
  supplier_id BIGINT NOT NULL,
  lead_time_days INT,
  min_order_qty DECIMAL(10,2),
  last_purchase_price DECIMAL(10,2),
  PRIMARY KEY (product_id, supplier_id),
  FOREIGN KEY (product_id) REFERENCES product(product_id),
  FOREIGN KEY (supplier_id) REFERENCES supplier(supplier_id)
);

CREATE TABLE purchase_order (
  po_id BIGINT NOT NULL,
  supplier_id BIGINT NOT NULL,
  employee_id BIGINT NOT NULL,
  note VARCHAR(512),
  created_time DATETIME NOT NULL,
  PRIMARY KEY (po_id),
  FOREIGN KEY (supplier_id) REFERENCES supplier(supplier_id),
  FOREIGN KEY (employee_id) REFERENCES employee(employee_id)
);

CREATE TABLE purchase_order_item (
  poi_id BIGINT NOT NULL,
  po_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  qty DECIMAL(10,2) NOT NULL CHECK (qty > 0),
  unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price >= 0),
  note VARCHAR(256),
  PRIMARY KEY (poi_id),
  FOREIGN KEY (po_id) REFERENCES purchase_order(po_id),
  FOREIGN KEY (product_id) REFERENCES product(product_id)
);

CREATE TABLE sales_order (
  so_id BIGINT NOT NULL,
  customer_id BIGINT,
  employee_id BIGINT NOT NULL,
  note VARCHAR(512),
  created_time DATETIME NOT NULL,
  PRIMARY KEY (so_id),
  FOREIGN KEY (customer_id) REFERENCES customer(customer_id),
  FOREIGN KEY (employee_id) REFERENCES employee(employee_id)
);

CREATE TABLE sales_order_item (
  soi_id BIGINT NOT NULL,
  so_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  qty DECIMAL(10,2) NOT NULL CHECK (qty > 0),
  unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price >= 0),
  note VARCHAR(256),
  created_time DATETIME NOT NULL,
  PRIMARY KEY (soi_id),
  FOREIGN KEY (so_id) REFERENCES sales_order(so_id),
  FOREIGN KEY (product_id) REFERENCES product(product_id)
);


-- Insert employees (8)
INSERT INTO employee (employee_id, emp_no, full_name, phone, email, role, is_active, hired_at) VALUES (2001, 'EMP2001', 'Alex Smith', '+1-202-555-2824', 'alex.smith@example.com', 'cashier', 1, '2023-01-26');
INSERT INTO employee (employee_id, emp_no, full_name, phone, email, role, is_active, hired_at) VALUES (2002, 'EMP2002', 'Blake Johnson', '+1-202-555-5506', 'blake.johnson@example.com', 'cashier', 1, '2023-09-08');
INSERT INTO employee (employee_id, emp_no, full_name, phone, email, role, is_active, hired_at) VALUES (2003, 'EMP2003', 'Casey Brown', '+1-202-555-4657', 'casey.brown@example.com', 'cashier', 1, '2023-05-23');
INSERT INTO employee (employee_id, emp_no, full_name, phone, email, role, is_active, hired_at) VALUES (2004, 'EMP2004', 'Drew Davis', '+1-202-555-2679', 'drew.davis@example.com', 'stocker', 1, '2024-07-12');
INSERT INTO employee (employee_id, emp_no, full_name, phone, email, role, is_active, hired_at) VALUES (2005, 'EMP2005', 'Emery Miller', '+1-202-555-2424', 'emery.miller@example.com', 'purchasing', 1, '2024-03-08');
INSERT INTO employee (employee_id, emp_no, full_name, phone, email, role, is_active, hired_at) VALUES (2006, 'EMP2006', 'Jordan Wilson', '+1-202-555-1520', 'jordan.wilson@example.com', 'supervisor', 1, '2023-01-31');
INSERT INTO employee (employee_id, emp_no, full_name, phone, email, role, is_active, hired_at) VALUES (2007, 'EMP2007', 'Logan Moore', '+1-202-555-2535', 'logan.moore@example.com', 'accountant', 1, '2023-08-12');
INSERT INTO employee (employee_id, emp_no, full_name, phone, email, role, is_active, hired_at) VALUES (2008, 'EMP2008', 'Morgan Taylor', '+1-202-555-4811', 'morgan.taylor@example.com', 'manager', 1, '2024-06-01');

-- Insert suppliers
INSERT INTO supplier (supplier_id, supplier_name, contact_name, phone, email, address) VALUES (3001, 'FreshFarm Co.', 'Quinn Smith', '+1-303-555-4257', 'freshfarmc@supplier.com', '833 Market Street, Springfield');
INSERT INTO supplier (supplier_id, supplier_name, contact_name, phone, email, address) VALUES (3002, 'Global Foods Ltd.', 'Taylor White', '+1-303-555-9928', 'globalfood@supplier.com', '529 Market Street, Springfield');
INSERT INTO supplier (supplier_id, supplier_name, contact_name, phone, email, address) VALUES (3003, 'Sunrise Beverages', 'Drew Taylor', '+1-303-555-5557', 'sunrisebev@supplier.com', '928 Market Street, Springfield');
INSERT INTO supplier (supplier_id, supplier_name, contact_name, phone, email, address) VALUES (3004, 'Prime Snacks Inc.', 'Alex Brown', '+1-303-555-7924', 'primesnack@supplier.com', '448 Market Street, Springfield');
INSERT INTO supplier (supplier_id, supplier_name, contact_name, phone, email, address) VALUES (3005, 'Daily Essentials', 'Emery Brown', '+1-303-555-4527', 'dailyessen@supplier.com', '881 Market Street, Springfield');

-- Insert products
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1001, 'Apple', 'bottle', 0.66, 1.29, 98.24);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1002, 'Banana', 'bottle', 0.45, 0.79, 85.84);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1003, 'Orange', 'bag', 0.51, 1.04, 132.09);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1004, 'Milk 1L', 'pcs', 0.89, 1.55, 39.22);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1005, 'Yogurt Cup', 'box', 0.61, 1.18, 99.31);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1006, 'Cola 500ml', 'bag', 0.48, 0.88, 173.55);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1007, 'Mineral Water 1L', 'pcs', 0.3, 0.62, 153.31);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1008, 'Chips 100g', 'bottle', 0.82, 1.47, 39.49);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1009, 'Chocolate Bar', 'bag', 1.01, 1.93, 73.29);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1010, 'Flour 2kg', 'can', 1.43, 2.57, 21.79);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1011, 'Rice 5kg', 'bottle', 2.77, 5.18, 79.46);
INSERT INTO product (product_id, product_name, unit, purchase_price, retail_price, current_stock) VALUES (1012, 'Olive Oil 1L', 'can', 3.51, 6.51, 56.91);

-- Insert customers
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4001, 'Alice Carter', '+1-415-555-3803', 'alice.carter@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4002, 'Bob Evans', '+1-415-555-9751', 'bob.evans@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4003, 'Charlie Green', '+1-415-555-5010', 'charlie.green@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4004, 'Diana Hall', '+1-415-555-3677', 'diana.hall@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4005, 'Ethan Irving', '+1-415-555-8573', 'ethan.irving@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4006, 'Fiona Jones', '+1-415-555-7216', 'fiona.jones@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4007, 'George King', '+1-415-555-5422', 'george.king@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4008, 'Hanna Lewis', '+1-415-555-4598', 'hanna.lewis@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4009, 'Ian Moore', '+1-415-555-6313', 'ian.moore@mail.com');
INSERT INTO customer (customer_id, customer_name, phone, email) VALUES (4010, 'Julia Nash', '+1-415-555-1916', 'julia.nash@mail.com');

-- Insert product_supplier
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1001, 3002, 2, 10, 0.66);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1002, 3004, 5, 1, 0.45);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1003, 3002, 5, 5, 0.51);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1004, 3004, 7, 20, 0.89);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1005, 3002, 5, 5, 0.61);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1006, 3002, 5, 20, 0.48);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1007, 3005, 7, 10, 0.3);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1008, 3002, 3, 20, 0.82);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1009, 3001, 2, 1, 1.01);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1010, 3002, 3, 20, 1.43);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1011, 3005, 2, 20, 2.77);
INSERT INTO product_supplier (product_id, supplier_id, lead_time_days, min_order_qty, last_purchase_price) VALUES (1012, 3004, 7, 10, 3.51);

-- Insert purchase orders (Oct 2025)
INSERT INTO purchase_order (po_id, supplier_id, employee_id, note, created_time) VALUES (5001, 3005, 2005, 'fast-moving replenishment', '2025-10-22 09:43:00');
INSERT INTO purchase_order (po_id, supplier_id, employee_id, note, created_time) VALUES (5002, 3005, 2005, 'promo buildup', '2025-10-05 13:48:00');
INSERT INTO purchase_order (po_id, supplier_id, employee_id, note, created_time) VALUES (5003, 3001, 2008, '', '2025-10-25 10:08:00');
INSERT INTO purchase_order (po_id, supplier_id, employee_id, note, created_time) VALUES (5004, 3001, 2006, 'promo buildup', '2025-10-01 17:35:00');
INSERT INTO purchase_order (po_id, supplier_id, employee_id, note, created_time) VALUES (5005, 3002, 2006, 'monthly restock', '2025-10-26 14:12:00');
INSERT INTO purchase_order (po_id, supplier_id, employee_id, note, created_time) VALUES (5006, 3004, 2008, 'promo buildup', '2025-10-11 09:15:00');

-- Insert purchase order items
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7001, 5001, 1006, 41.76, 0.57, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7002, 5001, 1002, 71.31, 0.4, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7003, 5001, 1005, 45.04, 0.55, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7004, 5001, 1007, 73.88, 0.37, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7005, 5001, 1003, 30.89, 0.54, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7006, 5002, 1009, 11.36, 1.1, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7007, 5002, 1001, 71.51, 0.73, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7008, 5002, 1010, 31.53, 1.34, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7009, 5002, 1006, 71.46, 0.57, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7010, 5002, 1008, 16.0, 0.82, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7011, 5003, 1003, 75.02, 0.56, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7012, 5003, 1005, 58.29, 0.65, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7013, 5003, 1009, 37.93, 1.04, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7014, 5003, 1007, 36.14, 0.38, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7015, 5003, 1004, 41.6, 0.84, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7016, 5004, 1004, 14.72, 0.8, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7017, 5004, 1001, 33.13, 0.66, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7018, 5004, 1002, 29.49, 0.45, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7019, 5004, 1011, 47.75, 2.81, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7020, 5004, 1012, 71.77, 3.53, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7021, 5005, 1011, 39.65, 2.76, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7022, 5005, 1007, 61.04, 0.33, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7023, 5005, 1006, 78.89, 0.4, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7024, 5006, 1009, 39.53, 0.97, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7025, 5006, 1008, 27.49, 0.9, '');
INSERT INTO purchase_order_item (poi_id, po_id, product_id, qty, unit_price, note) VALUES (7026, 5006, 1003, 41.02, 0.58, '');

-- Insert sales orders (Oct 2025)
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6001, 4001, 2008, '', '2025-10-27 08:05:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6002, 4008, 2003, 'coupon applied', '2025-10-14 16:42:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6003, 4003, 2001, '', '2025-10-31 16:05:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6004, 4010, 2001, 'coupon applied', '2025-10-14 17:36:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6005, 4010, 2001, 'coupon applied', '2025-10-03 16:13:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6006, 4009, 2003, '', '2025-10-30 09:56:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6007, 4001, 2001, 'loyalty sale', '2025-10-21 14:53:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6008, 4001, 2001, '', '2025-10-03 10:34:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6009, 4002, 2003, 'loyalty sale', '2025-10-25 16:56:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6010, 4002, 2006, 'loyalty sale', '2025-10-28 08:54:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6011, 4005, 2001, 'coupon applied', '2025-10-31 12:22:00');
INSERT INTO sales_order (so_id, customer_id, employee_id, note, created_time) VALUES (6012, 4002, 2006, 'loyalty sale', '2025-10-29 17:12:00');

-- Insert sales order items
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8001, 6001, 1007, 4.37, 0.78, '', '2025-10-27 09:02:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8002, 6001, 1008, 1.41, 1.48, '', '2025-10-27 08:29:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8003, 6002, 1003, 2.52, 0.96, '', '2025-10-14 17:29:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8004, 6002, 1004, 4.8, 1.67, '', '2025-10-14 16:45:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8005, 6002, 1005, 1.35, 1.22, '', '2025-10-14 17:40:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8006, 6003, 1010, 5.73, 2.54, '', '2025-10-31 16:12:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8007, 6003, 1002, 7.59, 0.86, '', '2025-10-31 16:42:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8008, 6004, 1005, 2.67, 1.2, '', '2025-10-14 18:18:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8009, 6004, 1004, 5.52, 1.59, '', '2025-10-14 18:35:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8010, 6004, 1006, 6.26, 0.8, '', '2025-10-14 18:05:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8011, 6005, 1003, 7.15, 1.05, '', '2025-10-03 16:23:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8012, 6005, 1006, 4.07, 0.94, '', '2025-10-03 16:32:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8013, 6005, 1002, 5.28, 0.99, '', '2025-10-03 16:54:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8014, 6006, 1002, 2.09, 0.77, '', '2025-10-30 10:09:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8015, 6006, 1012, 6.02, 6.47, '', '2025-10-30 10:36:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8016, 6006, 1009, 6.97, 1.98, '', '2025-10-30 10:12:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8017, 6007, 1001, 6.4, 1.38, '', '2025-10-21 15:09:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8018, 6007, 1006, 2.13, 0.91, '', '2025-10-21 15:38:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8019, 6008, 1010, 4.01, 2.48, '', '2025-10-03 10:57:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8020, 6008, 1009, 7.29, 2.07, '', '2025-10-03 11:29:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8021, 6008, 1003, 1.28, 1.05, '', '2025-10-03 11:17:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8022, 6009, 1012, 7.83, 6.65, '', '2025-10-25 17:52:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8023, 6009, 1003, 3.89, 0.99, '', '2025-10-25 17:55:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8024, 6009, 1004, 3.33, 1.73, '', '2025-10-25 17:47:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8025, 6009, 1011, 5.69, 5.3, '', '2025-10-25 17:11:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8026, 6010, 1004, 3.45, 1.7, '', '2025-10-28 09:49:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8027, 6010, 1008, 2.59, 1.38, '', '2025-10-28 09:06:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8028, 6011, 1007, 7.57, 0.55, '', '2025-10-31 12:38:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8029, 6011, 1011, 2.25, 5.37, '', '2025-10-31 12:38:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8030, 6011, 1009, 1.27, 2.01, '', '2025-10-31 12:44:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8031, 6011, 1006, 6.1, 0.87, '', '2025-10-31 13:00:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8032, 6012, 1012, 1.01, 6.69, '', '2025-10-29 17:46:00');
INSERT INTO sales_order_item (soi_id, so_id, product_id, qty, unit_price, note, created_time) VALUES (8033, 6012, 1007, 5.81, 0.8, '', '2025-10-29 17:59:00');
