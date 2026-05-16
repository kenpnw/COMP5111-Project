import { useState, useEffect } from 'react';

// 后端 API 地址
const API_URL = 'http://192.168.5.11:8000/api/dashboard/stats/';

export const useGraphData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (e) {
        console.error("Fetching dashboard data failed:", e);
        setError(e.message);
        // 如果后端连接失败，使用模拟数据兜底，方便查看 UI 效果
        console.warn("Using Mock Data due to fetch error.");
        setData(getMockData());
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};

// 模拟数据 (当后端未启动时使用)
const getMockData = () => ({
  low_stock: [
    { product_name: '有机胡萝卜', current_stock: 3 },
    { product_name: '全脂牛奶', current_stock: 5 },
    { product_name: '海盐薯片', current_stock: 8 },
    { product_name: '鸡蛋', current_stock: 9 }
  ],
  inventory_val: [
    { product_name: '进口牛排', total_value: 5000 },
    { product_name: '红酒', total_value: 3200 },
    { product_name: '橄榄油', total_value: 2100 },
    { product_name: '咖啡豆', total_value: 1800 }
  ],
  sales_trend: [
    { date: '2023-10-01', total_revenue: 1200 },
    { date: '2023-10-02', total_revenue: 1800 },
    { date: '2023-10-03', total_revenue: 1500 },
    { date: '2023-10-04', total_revenue: 2200 },
    { date: '2023-10-05', total_revenue: 2600 }
  ],
  top_products: [
    { product__product_name: '矿泉水', total_sold: 150 },
    { product__product_name: '可乐', total_sold: 120 },
    { product__product_name: '面包', total_sold: 90 },
    { product__product_name: '纸巾', total_sold: 85 }
  ]
});