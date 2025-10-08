'use client'
import * as echarts from 'echarts';
import { useEffect, useRef, useState } from 'react';

interface PieChartProps {
  data: any[];
  text?: string;
  subtext?: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, text, subtext }) => {
  const [chartInstance, setChartInstance] = useState<echarts.EChartsType | null>(null);
  const chartDiv = useRef<HTMLDivElement | null>(null);

  // ✅ Fix type for setTimeout ref
  const resizeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const newData = data?.map((item: any) => ({
    ...item,
    name: item?.name,
  }));

  useEffect(() => {
    if (!chartDiv.current) return;

    const chart = echarts.init(chartDiv.current);
    setChartInstance(chart);

    chart.setOption({
      title: {
        text,
        subtext,
        left: 'center',
      },
      tooltip: { trigger: 'item' },
      legend: {
        bottom: 10,
        left: 'center',
        data: newData?.map((item: any) => item?.name),
      },
      series: [
        {
          type: 'pie',
          radius: '65%',
          center: ['50%', '50%'],
          selectedMode: 'single',
          data: newData,
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
          label: { show: false, position: 'center' },
          labelLine: { show: false },
        },
      ],
    });

    return () => {
      chart.dispose();
    };
  }, [data, text, subtext]);

  useEffect(() => {
    if (!chartDiv.current) return;

    const resizeHandler = () => {
      if (resizeTimeout.current) clearTimeout(resizeTimeout.current);
      resizeTimeout.current = setTimeout(() => {
        chartInstance?.resize();
      }, 200);
    };

    const observer = new ResizeObserver(resizeHandler);
    observer.observe(chartDiv.current);

    return () => {
      observer.disconnect();
      if (resizeTimeout.current) clearTimeout(resizeTimeout.current);
    };
  }, [chartInstance]);

  return <div ref={chartDiv} style={{ width: '100%', height: '400px' }} />;
};

export default PieChart;
