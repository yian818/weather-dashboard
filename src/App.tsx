import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar, ResponsiveContainer
} from 'recharts';

// 模拟天气数据
const weatherData = [
  { day: '1日', temperature: 20, precipitation: 0 },
  { day: '2日', temperature: 22, precipitation: 5 },
  { day: '3日', temperature: 18, precipitation: 10 },
  { day: '4日', temperature: 15, precipitation: 15 },
  { day: '5日', temperature: 17, precipitation: 8 },
  { day: '6日', temperature: 21, precipitation: 3 },
  { day: '7日', temperature: 23, precipitation: 0 },
];

// 天气卡片数据
const weatherCards = [
  {
    title: '当前温度',
    value: '22°C',
    icon: '🌡️',
    description: '晴朗'
  },
  {
    title: '湿度',
    value: '65%',
    icon: '💧',
    description: '适宜'
  },
  {
    title: '风速',
    value: '3.2 m/s',
    icon: '💨',
    description: '微风'
  },
  {
    title: '气压',
    value: '1013 hPa',
    icon: '🌤️',
    description: '稳定'
  }
];

function App() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>天气数据可视化仪表盘</h1>
        <div className="date">2026年4月28日</div>
      </div>
      
      <div className="weather-cards">
        {weatherCards.map((card, index) => (
          <div key={index} className="weather-card">
            <div className="card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <div className="card-value">{card.value}</div>
            <div className="card-description">{card.description}</div>
          </div>
        ))}
      </div>
      
      <div className="charts-container">
        <div className="chart-wrapper">
          <h2>温度趋势</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weatherData}>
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
          </ResponsiveContainer>
        </div>
        
        <div className="chart-wrapper">
          <h2>降水量</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weatherData}>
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
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;