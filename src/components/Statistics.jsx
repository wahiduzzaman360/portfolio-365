import React from 'react';
import { FaBriefcase, FaCheckCircle, FaSmile, FaCode } from 'react-icons/fa';
import stats from './data/statistics.json';

const Statistics = () => {
  const iconMap = {
    FaBriefcase: FaBriefcase,
    FaCheckCircle: FaCheckCircle,
    FaSmile: FaSmile,
    FaCode: FaCode,
  };

  return (
    <div className="container statistics" id="statistics">
      <h1>Quick Stats</h1>
      <div className="stats-grid">
        {stats.map((stat) => {
          const IconComponent = iconMap[stat.icon];
          return (
            <div key={stat.id} className="stat-card">
              <div className="stat-icon">
                <IconComponent />
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Statistics;
