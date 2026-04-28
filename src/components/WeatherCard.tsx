import React from 'react';

interface WeatherCardProps {
  title: string;
  value: string;
  icon: string;
  description: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ title, value, icon, description }) => {
  return (
    <div className="weather-card">
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <div className="card-value">{value}</div>
      <div className="card-description">{description}</div>
    </div>
  );
};

export default WeatherCard;