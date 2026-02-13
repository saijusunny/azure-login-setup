'use client';

import React, { useEffect, useRef } from 'react';

// ECharts Component
function EChartsComponent({ option, style }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    let mounted = true;

    const loadAndInitChart = async () => {
      if (!chartRef.current || !mounted) return;

      try {
        // Load ECharts from CDN
        if (!window.echarts) {
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js';
          script.async = true;
          
          await new Promise((resolve, reject) => {
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }

        if (!mounted || !chartRef.current) return;

        // Initialize chart
        if (chartInstance.current) {
          chartInstance.current.dispose();
        }

        chartInstance.current = window.echarts.init(chartRef.current);
        chartInstance.current.setOption(option);

        // Handle resize
        const handleResize = () => {
          if (chartInstance.current && mounted) {
            chartInstance.current.resize();
          }
        };

        window.addEventListener('resize', handleResize);

        return () => {
          window.removeEventListener('resize', handleResize);
        };
      } catch (error) {
        console.error('Error loading ECharts:', error);
      }
    };

    loadAndInitChart();

    return () => {
      mounted = false;
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = null;
      }
    };
  }, [option]);

  return <div ref={chartRef} style={style}></div>;
}

// testBerry theme colors - matching the blue gradient theme
const colors = {
  primary: '#000000',      // Pure black
  secondary: '#1A1A1A',    // Deep gray-black
  tertiary: '#2F2F2F',     // Dark gray
  accent1: '#4A4A4A',      // Medium dark gray
  accent2: '#6B6B6B',      // Mid gray
  accent3: '#9A9A9A',      // Light gray accent
  text: '#111111',         // Dark text (near black)
  textLight: '#A0A0A0',     // Light text
  background: '#F5F5F5',   // Soft light background (white tint)
  border: '#D1D1D1'        // Border light gray
};


// Line Chart Option
const lineChartOption = {
  title: {
    text: 'Revenue & Expenses',
    textStyle: { color: colors.text, fontSize: 18, fontWeight: 600 }
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'cross' },
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    padding: 10,
    textStyle: {
      color: '#1e293b',
      fontSize: 13,
      fontWeight: 500
    },
    extraCssText: 'border-radius:8px; box-shadow:0px 4px 12px rgba(0,0,0,0.08);'
  },

  legend: {
    data: ['Revenue', 'Expenses'],
    textStyle: { color: colors.text },
    top: '10%'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '22%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    axisLine: { lineStyle: { color: colors.border } },
    axisLabel: { color: colors.textLight }
  },
  yAxis: {
    type: 'value',
    axisLine: { lineStyle: { color: colors.border } },
    axisLabel: { color: colors.textLight },
    splitLine: { lineStyle: { color: colors.border, type: 'dashed' } }
  },
  series: [
    {
      name: 'Revenue',
      type: 'line',
      smooth: true,
      data: [4000, 3000, 2000, 2780, 1890, 2390, 3490],
      itemStyle: { color: colors.primary },
      lineStyle: { width: 3 },
      areaStyle: { 
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(59, 130, 246, 0.4)' },
            { offset: 1, color: 'rgba(59, 130, 246, 0.05)' }
          ]
        }
      }
    },
    {
      name: 'Expenses',
      type: 'line',
      smooth: true,
      data: [2400, 1398, 9800, 3908, 4800, 3800, 4300],
      itemStyle: { color: colors.accent2 },
      lineStyle: { width: 3 },
      areaStyle: { 
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(29, 78, 216, 0.4)' },
            { offset: 1, color: 'rgba(29, 78, 216, 0.05)' }
          ]
        }
      }
    }
  ]
};

// Bar Chart Option
const barChartOption = {
  title: {
    text: 'Monthly Performance',
    textStyle: { color: colors.text, fontSize: 18, fontWeight: 600 }
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  legend: {
    data: ['Revenue', 'Expenses', 'Profit'],
    textStyle: { color: colors.text },
    top: '10%'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '22%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    axisLine: { lineStyle: { color: colors.border } },
    axisLabel: { color: colors.textLight }
  },
  yAxis: {
    type: 'value',
    axisLine: { lineStyle: { color: colors.border } },
    axisLabel: { color: colors.textLight },
    splitLine: { lineStyle: { color: colors.border, type: 'dashed' } }
  },
  series: [
    {
      name: 'Revenue',
      type: 'bar',
      data: [4000, 3000, 2000, 2780, 1890, 2390, 3490],
      itemStyle: { 
        color: colors.primary,
        borderRadius: [4, 4, 0, 0]
      }
    },
    {
      name: 'Expenses',
      type: 'bar',
      data: [2400, 1398, 9800, 3908, 4800, 3800, 4300],
      itemStyle: { 
        color: colors.secondary,
        borderRadius: [4, 4, 0, 0]
      }
    },
    {
      name: 'Profit',
      type: 'bar',
      data: [1600, 1602, -7800, -1128, -2910, -1410, -810],
      itemStyle: { 
        color: colors.tertiary,
        borderRadius: [4, 4, 0, 0]
      }
    }
  ]
};

// Pie Chart Option
const pieChartOption = {
  title: {
    text: 'Product Distribution',
    textStyle: { color: colors.text, fontSize: 18, fontWeight: 600 },
    left: 'center'
  },
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b}: {c} ({d}%)'
  },
  legend: {
    orient: 'vertical',
    right: '10%',
    top: 'center',
    textStyle: { color: colors.text }
  },
  series: [
    {
      name: 'Products',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['40%', '55%'],
      data: [
        { value: 400, name: 'Electronics', itemStyle: { color: colors.primary } },
        { value: 300, name: 'Clothing', itemStyle: { color: colors.secondary } },
        { value: 200, name: 'Food', itemStyle: { color: colors.tertiary } },
        { value: 150, name: 'Books', itemStyle: { color: colors.accent1 } },
        { value: 100, name: 'Toys', itemStyle: { color: colors.accent2 } }
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.3)'
        }
      },
      label: {
        color: colors.text,
        fontSize: 12
      }
    }
  ]
};

// Gauge Chart Option
const gaugeChartOption = {
  title: {
    text: 'Performance Score',
    textStyle: { color: colors.text, fontSize: 18, fontWeight: 600 },
    left: 'center'
  },
  series: [
    {
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      center: ['50%', '65%'],
      radius: '90%',
      min: 0,
      max: 100,
      splitNumber: 8,
      axisLine: {
        lineStyle: {
          width: 8,
          color: [
            [0.25, colors.accent3],
            [0.5, colors.accent2],
            [0.75, colors.accent1],
            [1, colors.primary]
          ]
        }
      },
      pointer: {
        icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
        length: '12%',
        width: 20,
        offsetCenter: [0, '-60%'],
        itemStyle: {
          color: colors.primary
        }
      },
      axisTick: {
        length: 12,
        lineStyle: {
          color: 'auto',
          width: 2
        }
      },
      splitLine: {
        length: 20,
        lineStyle: {
          color: 'auto',
          width: 4
        }
      },
      axisLabel: {
        color: colors.textLight,
        fontSize: 12,
        distance: -60
      },
      title: {
        offsetCenter: [0, '-10%'],
        fontSize: 16,
        color: colors.text
      },
      detail: {
        fontSize: 32,
        offsetCenter: [0, '-35%'],
        valueAnimation: true,
        formatter: '{value}%',
        color: colors.primary,
        fontWeight: 'bold'
      },
      data: [
        {
          value: 72,
          name: 'Overall Score'
        }
      ]
    }
  ]
};

// Scatter Chart Option
const scatterChartOption = {
  title: {
    text: 'Sales vs Marketing Spend',
    textStyle: { color: colors.text, fontSize: 18, fontWeight: 600 }
  },
  tooltip: {
    trigger: 'item'
  },
  grid: {
    left: '3%',
    right: '7%',
    bottom: '7%',
    top: '18%',
    containLabel: true
  },
  xAxis: {
    name: 'Marketing',
    nameTextStyle: { color: colors.textLight },
    type: 'value',
    scale: true,
    axisLine: { lineStyle: { color: colors.border } },
    axisLabel: { color: colors.textLight },
    splitLine: { lineStyle: { color: colors.border, type: 'dashed' } }
  },
  yAxis: {
    name: 'Sales',
    nameTextStyle: { color: colors.textLight },
    type: 'value',
    scale: true,
    axisLine: { lineStyle: { color: colors.border } },
    axisLabel: { color: colors.textLight },
    splitLine: { lineStyle: { color: colors.border, type: 'dashed' } }
  },
  series: [
    {
      type: 'scatter',
      symbolSize: 18,
      data: [
        [100, 200],
        [120, 100],
        [170, 300],
        [140, 250],
        [150, 400],
        [110, 280],
        [180, 350],
        [160, 380],
        [130, 220],
        [190, 420]
      ],
      itemStyle: {
        color: colors.primary,
        shadowBlur: 8,
        shadowColor: 'rgba(74, 144, 226, 0.4)',
        shadowOffsetY: 3
      }
    }
  ]
};

// Radar Chart Option
const radarChartOption = {
  title: {
    text: 'Product Metrics',
    textStyle: { color: colors.text, fontSize: 18, fontWeight: 600 },
    left: 'center'
  },
  tooltip: {
    trigger: 'item'
  },
  legend: {
    data: ['Product A', 'Product B'],
    textStyle: { color: colors.text },
    top: '10%'
  },
  radar: {
    indicator: [
      { name: 'Sales', max: 100 },
      { name: 'Quality', max: 100 },
      { name: 'Marketing', max: 100 },
      { name: 'Support', max: 100 },
      { name: 'Innovation', max: 100 }
    ],
    axisName: {
      color: colors.text
    },
    splitArea: {
      areaStyle: {
        color: ['rgba(59, 130, 246, 0.05)', 'rgba(59, 130, 246, 0.1)']
      }
    },
    axisLine: {
      lineStyle: {
        color: colors.border
      }
    },
    splitLine: {
      lineStyle: {
        color: colors.border
      }
    }
  },
  series: [
    {
      name: 'Product Comparison',
      type: 'radar',
      data: [
        {
          value: [80, 90, 70, 85, 75],
          name: 'Product A',
          lineStyle: {
            color: colors.primary,
            width: 2
          },
          itemStyle: {
            color: colors.primary
          },
          areaStyle: {
            color: 'rgba(59, 130, 246, 0.2)'
          }
        },
        {
          value: [70, 75, 85, 80, 90],
          name: 'Product B',
          lineStyle: {
            color: colors.accent1,
            width: 2
          },
          itemStyle: {
            color: colors.accent1
          },
          areaStyle: {
            color: 'rgba(37, 99, 235, 0.2)'
          }
        }
      ]
    }
  ]
};

export default function Dashboard3() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">testBerry Dashboard</h1>
          <p className="text-gray-600">Analytics Dashboard with Apache ECharts</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Line Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <EChartsComponent 
              option={lineChartOption} 
              style={{ width: '100%', height: '320px' }}
            />
          </div>

          {/* Bar Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <EChartsComponent 
              option={barChartOption} 
              style={{ width: '100%', height: '320px' }}
            />
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <EChartsComponent 
              option={pieChartOption} 
              style={{ width: '100%', height: '320px' }}
            />
          </div>

          {/* Gauge Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <EChartsComponent 
              option={gaugeChartOption} 
              style={{ width: '100%', height: '320px' }}
            />
          </div>

          {/* Scatter Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <EChartsComponent 
              option={scatterChartOption} 
              style={{ width: '100%', height: '320px' }}
            />
          </div>

          {/* Radar Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <EChartsComponent 
              option={radarChartOption} 
              style={{ width: '100%', height: '320px' }}
            />
          </div>

        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium opacity-90">Total Revenue</h3>
                <p className="text-3xl font-bold mt-2">$21,550</p>
                <p className="text-sm opacity-80 mt-1">↑ 12.5%</p>
              </div>
              <div className="text-5xl opacity-30">💰</div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium opacity-90">Active Users</h3>
                <p className="text-3xl font-bold mt-2">4,100</p>
                <p className="text-sm opacity-80 mt-1">↑ 28.1%</p>
              </div>
              <div className="text-5xl opacity-30">👥</div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium opacity-90">Products Sold</h3>
                <p className="text-3xl font-bold mt-2">1,150</p>
                <p className="text-sm opacity-80 mt-1">↑ 8.3%</p>
              </div>
              <div className="text-5xl opacity-30">📦</div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium opacity-90">Performance</h3>
                <p className="text-3xl font-bold mt-2">72%</p>
                <p className="text-sm opacity-80 mt-1">↑ 5.2%</p>
              </div>
              <div className="text-5xl opacity-30">📊</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}