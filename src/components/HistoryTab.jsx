import React from 'react';
import './HistoryTab.css';

const HistoryTab = ({ history }) => {
    // Sort history newest first
    const sortedHistory = [...history].sort((a, b) => b.timestamp - a.timestamp);

    return (
        <div className="history-tab glass-panel">
            <h2>Intake History</h2>

            {sortedHistory.length === 0 ? (
                <div className="empty-state">
                    <p>No history yet. Start hydrating!</p>
                </div>
            ) : (
                <div className="history-calendar">
                    {sortedHistory.map((day) => {
                        const percentage = Math.min(100, Math.round((day.intake / day.goal) * 100));
                        const extra = day.intake > day.goal ? day.intake - day.goal : 0;
                        const reachedGoal = day.intake >= day.goal;

                        return (
                            <div key={day.date} className="history-card">
                                <div className="card-header">
                                    <h3>{new Date(day.timestamp).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</h3>
                                    <span className={`status-badge ${reachedGoal ? 'success' : 'pending'}`}>
                                        {reachedGoal ? 'Goal Reached' : `${percentage}%`}
                                    </span>
                                </div>

                                <div className="card-body">
                                    <div className="stat-row">
                                        <span className="stat-label">Total Intake</span>
                                        <span className="stat-value">{day.intake} / {day.goal} ml</span>
                                    </div>

                                    {reachedGoal && (
                                        <div className="stat-row highlight">
                                            <span className="stat-label">Time Reached</span>
                                            <span className="stat-value">{day.goalReachedAt || 'N/A'}</span>
                                        </div>
                                    )}

                                    {extra > 0 && (
                                        <div className="stat-row extra">
                                            <span className="stat-label">Extra Water</span>
                                            <span className="stat-value">+{extra} ml</span>
                                        </div>
                                    )}

                                    <div className="mini-progress-bar">
                                        <div
                                            className="mini-progress-fill"
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default HistoryTab;
