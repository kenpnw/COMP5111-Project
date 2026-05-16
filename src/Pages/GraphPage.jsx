import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { useGraphData } from '../Interface/GraphLogic';
import '../CSS/GraphPage.css';

const GraphPage = () => {
    const { data, loading, error } = useGraphData();

    if (loading) return <div className="loading-container">数据加载中...</div>;
    if (error && !data) return <div className="error-container">加载失败: {error}</div>;

    const commonGrid = { left: '3%', right: '4%', bottom: '3%', containLabel: true };

    // 1. 库存预警 (红色渐变)
    const getLowStockOption = () => ({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: commonGrid,
        xAxis: { type: 'value', splitLine: { lineStyle: { type: 'dashed' } } },
        yAxis: {
            type: 'category',
            data: data.low_stock.map(item => item.product_name),
            axisLabel: { fontSize: 12, fontWeight: 500 }
        },
        series: [{
            name: '当前库存',
            type: 'bar',
            data: data.low_stock.map(item => item.current_stock),
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                    { offset: 0, color: '#ff7e5f' },
                    { offset: 1, color: '#feb47b' }
                ]),
                borderRadius: [0, 4, 4, 0]
            },
            barWidth: '50%',
            label: { show: true, position: 'right', fontWeight: 'bold' }
        }]
    });

    // 2. 资金占用
    const getInventoryValOption = () => ({
        tooltip: { trigger: 'item' },
        legend: {
            type: 'scroll',
            bottom: '0%',
            left: 'center',
            itemWidth: 14,
            itemHeight: 14
        },
        series: [{
            name: 'Inventory Occupied',
            type: 'pie',
            radius: ['40%', '65%'],
            center: ['50%', '45%'],
            itemStyle: {
                borderRadius: 8,
                borderColor: '#fff',
                borderWidth: 2
            },
            data: data.inventory_val.map(item => ({
                name: item.product_name,
                value: item.total_value
            })),
            label: { show: false },
            emphasis: { label: { show: true, fontSize: 16, fontWeight: 'bold' } }
        }]
    });

    // 3. 销售趋势
    const getSalesTrendOption = () => ({
        tooltip: { trigger: 'axis' },
        grid: { ...commonGrid, top: '10%' },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: data.sales_trend.map(item => item.date),
            axisLine: { show: false },
            axisTick: { show: false }
        },
        yAxis: { type: 'value', splitLine: { lineStyle: { type: 'dashed' } } },
        series: [{
            name: 'Sales Amount',
            data: data.sales_trend.map(item => item.total_revenue),
            type: 'line',
            smooth: true,
            showSymbol: false,
            lineStyle: { width: 3, color: '#3b82f6' },
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(59, 130, 246, 0.5)' },
                    { offset: 1, color: 'rgba(59, 130, 246, 0.05)' }
                ])
            }
        }]
    });

    // 4. 热销排行
    const getTopProductsOption = () => ({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: commonGrid,
        xAxis: {
            type: 'category',
            data: data.top_products.map(item => item.product__product_name),
            axisLabel: { rotate: 30, interval: 0, fontSize: 11 }
        },
        yAxis: { type: 'value', splitLine: { show: false } },
        series: [{
            name: 'Amount',
            data: data.top_products.map(item => item.total_sold),
            type: 'bar',
            barWidth: '40%',
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#8b5cf6' },
                    { offset: 1, color: '#c4b5fd' }
                ]),
                borderRadius: [6, 6, 0, 0]
            }
        }]
    });

    return (
        // [!!] 唯一修改处：使用新的类名 graph-screen-container
        <div className="graph-screen-container">
            <div className="charts-grid">
                <div className="chart-card">
                    <div className="card-header">
                        <h3>🔴 Low Stock Alert</h3>
                    </div>
                    <div className="chart-content">
                        <ReactECharts
                            option={getLowStockOption()}
                            style={{ height: '100%', width: '100%' }}
                            opts={{ renderer: 'svg' }}
                        />
                    </div>
                </div>

                <div className="chart-card">
                    <div className="card-header">
                        <h3>💰 Inventory Value</h3>
                    </div>
                    <div className="chart-content">
                        <ReactECharts
                            option={getInventoryValOption()}
                            style={{ height: '100%', width: '100%' }}
                            opts={{ renderer: 'svg' }}
                        />
                    </div>
                </div>

                <div className="chart-card">
                    <div className="card-header">
                        <h3>📈 Sales Trend</h3>
                    </div>
                    <div className="chart-content">
                        <ReactECharts
                            option={getSalesTrendOption()}
                            style={{ height: '100%', width: '100%' }}
                            opts={{ renderer: 'svg' }}
                        />
                    </div>
                </div>

                <div className="chart-card">
                    <div className="card-header">
                        <h3>🏆 Top 10 (Best Sellers)</h3>
                    </div>
                    <div className="chart-content">
                        <ReactECharts
                            option={getTopProductsOption()}
                            style={{ height: '100%', width: '100%' }}
                            opts={{ renderer: 'svg' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GraphPage;