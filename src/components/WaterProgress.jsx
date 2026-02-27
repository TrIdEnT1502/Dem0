import React from 'react';
import './WaterProgress.css';

const WaterProgress = ({ current, goal }) => {
  const percentage = Math.min(100, Math.round((current / goal) * 100)) || 0;
  
  // Calculate wave styles based on percentage
  const waterHeight = `${percentage}%`;
  
  return (
    <div className="water-progress-container glass-panel">
      <div className="progress-circle">
        <div className="water-fill" style={{ height: waterHeight }}>
          <div className="wave wave1"></div>
          <div className="wave wave2"></div>
        </div>
        
        <div className="progress-text">
          <h2 className="percentage">{percentage}%</h2>
          <p className="details">{current} / {goal} ml</p>
        </div>
      </div>
      
      {percentage >= 100 && (
        <div className="goal-reached">
          <span>🎉 Daily Goal Reached! 🎉</span>
        </div>
      )}
    </div>
  );
};

export default WaterProgress;
