'use client';

import { useEffect, useReducer } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatBytes } from '@/lib/utils/format';

interface SpeedData {
  time: string;
  download: number;
  upload: number;
}

interface SpeedChartProps {
  downloadSpeed: string;
  uploadSpeed: string;
}

function speedDataReducer(prevData: SpeedData[], nextDataPoint: SpeedData) {
  const newData = [...prevData, nextDataPoint];
  return newData.length > 30 ? newData.slice(-30) : newData;
}

export function SpeedChart({ downloadSpeed, uploadSpeed }: SpeedChartProps) {
  const [data, addDataPoint] = useReducer(speedDataReducer, []);

  useEffect(() => {
    const now = new Date();
    const time = now.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    addDataPoint({
      time,
      download: parseInt(downloadSpeed, 10),
      upload: parseInt(uploadSpeed, 10),
    });
  }, [downloadSpeed, uploadSpeed]);

  const formatSpeed = (value: number) => {
    return formatBytes(value);
  };

  const formatTooltipSpeed = (value: unknown) => {
    const numericValue = typeof value === 'number' ? value : Number(value ?? 0);
    return [`${formatBytes(numericValue)}/s`];
  };

  return (
    <div className="w-full h-[300px] bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
            interval="preserveStartEnd"
          />
          <YAxis
            tickFormatter={formatSpeed}
            width={80}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            formatter={formatTooltipSpeed}
            labelStyle={{ fontSize: 12 }}
          />
          <Line
            type="monotone"
            dataKey="download"
            stroke="#3b82f6"
            name="下载速度"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="upload"
            stroke="#10b981"
            name="上传速度"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
} 