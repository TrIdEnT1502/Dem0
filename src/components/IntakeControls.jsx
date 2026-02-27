import React from 'react';
import './IntakeControls.css';

const presetSizes = [
    { amount: 100, label: 'Cup', icon: '☕' },
    { amount: 250, label: 'Glass', icon: '🥛' },
    { amount: 500, label: 'Bottle', icon: '🥤' },
    { amount: 1000, label: 'Jug', icon: '🚰' }
];

const IntakeControls = ({ onAddWater }) => {
    return (
        <div className="controls-container glass-panel">
            <h3>Quick Add</h3>
            <div className="preset-grid">
                {presetSizes.map((preset) => (
                    <button
                        key={preset.amount}
                        className="preset-btn"
                        onClick={() => onAddWater(preset.amount)}
                        aria-label={`Add ${preset.amount}ml of water`}
                    >
                        <span className="preset-icon">{preset.icon}</span>
                        <span className="preset-amount">+{preset.amount}ml</span>
                        <span className="preset-label">{preset.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default IntakeControls;
