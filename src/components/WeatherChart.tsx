// 天气图表组件实现
import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar, ResponsiveContainer
} from 'recharts';

interface WeatherChartProps {
  data: Array<{
    day: string;
    temperature: number;
    precipitation: number;
  }>;
  type: 'temperature' | 'precipitation';
  title: string;
}

const WeatherChart: React.FC<WeatherChartProps> = ({ data, type, title }) => {
  return (
    <div className="chart-wrapper">
      <h2>{title}</h2>
      <ResponsiveContainer width="100%" height={300}>
        {type === 'temperature' ? (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="temperature" 
              stroke="#ff7300" 
              activeDot={{ r: 8 }} 
              name="温度 (°C)"
            />
          </LineChart>
        ) : (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar 
              dataKey="precipitation" 
              fill="#3b82f6" 
              name="降水量 (mm)"
            />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default WeatherChart;