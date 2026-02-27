import React, { useState } from 'react';
import './SettingsPanel.css';

const SettingsPanel = ({ goal, onUpdateGoal, onReset }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [newGoal, setNewGoal] = useState(goal);
    const [confirmReset, setConfirmReset] = useState(false);

    const handleSave = () => {
        const val = parseInt(newGoal, 10);
        if (!isNaN(val) && val > 0) {
            onUpdateGoal(val);
        }
        setIsEditing(false);
    };

    const handleReset = () => {
        onReset();
        setConfirmReset(false);
    };

    return (
        <div className="settings-panel glass-panel">

            <div className="settings-section">
                <label>Daily Goal (ml)</label>
                {isEditing ? (
                    <div className="edit-group">
                        <input
                            type="number"
                            value={newGoal}
                            onChange={(e) => setNewGoal(e.target.value)}
                            className="goal-input"
                            autoFocus
                        />
                        <button className="save-btn" onClick={handleSave}>Save</button>
                        <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
                    </div>
                ) : (
                    <div className="view-group">
                        <span className="current-goal">{goal} ml</span>
                        <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
                    </div>
                )}
            </div>

            <div className="divider"></div>

            <div className="settings-section">
                {confirmReset ? (
                    <div className="confirm-reset">
                        <p>Are you sure?</p>
                        <div className="confirm-actions">
                            <button className="confirm-yes" onClick={handleReset}>Yes, Reset</button>
                            <button className="confirm-no" onClick={() => setConfirmReset(false)}>Cancel</button>
                        </div>
                    </div>
                ) : (
                    <button className="reset-btn" onClick={() => setConfirmReset(true)}>
                        Reset Today's Progress
                    </button>
                )}
            </div>

        </div>
    );
};

export default SettingsPanel;
