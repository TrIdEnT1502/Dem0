import React, { useState, useEffect } from 'react';
import WaterProgress from './components/WaterProgress';
import IntakeControls from './components/IntakeControls';
import SettingsPanel from './components/SettingsPanel';
import HistoryTab from './components/HistoryTab';
import './App.css';

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard'); // 'dashboard' | 'history'

  const [intake, setIntake] = useState(0);
  const [goal, setGoal] = useState(2500);
  const [history, setHistory] = useState([]);

  // Load from local storage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('waterTrackerData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      const { savedIntake, savedGoal, savedDate, savedHistory } = parsedData;

      const today = new Date().toDateString();
      const currentHistory = savedHistory || [];

      if (savedDate !== today) {
        // It's a new day, save yesterday's final state if it wasn't already updated perfectly
        // (Handled automatically on daily update, but safety fallback)
        setIntake(0);
        setGoal(savedGoal || 2500);
        setHistory(currentHistory);
        saveData(0, savedGoal || 2500, currentHistory);
      } else {
        setIntake(savedIntake);
        setGoal(savedGoal);
        setHistory(currentHistory);
      }
    } else {
      saveData(0, 2500, []);
    }
  }, []);

  const saveData = (newIntake, newGoal, newHistory) => {
    const todayStr = new Date().toDateString();

    // Replace today's record in history, or add it
    let updatedHistory = [...(newHistory || history)];
    const todayIndex = updatedHistory.findIndex(h => h.date === todayStr);

    // Determine goalReachedAt
    let goalReachedAt = null;
    if (newIntake >= newGoal) {
      // If we already have a recorded time, keep it
      if (todayIndex >= 0 && updatedHistory[todayIndex].goalReachedAt) {
        goalReachedAt = updatedHistory[todayIndex].goalReachedAt;
      } else {
        // First time crossing the goal today
        goalReachedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }
    // If newIntake < newGoal (e.g. after reset), goalReachedAt stays null

    const todayRecord = {
      date: todayStr,
      intake: newIntake,
      goal: newGoal,
      timestamp: new Date().getTime(),
      goalReachedAt: goalReachedAt,
    };

    if (todayIndex >= 0) {
      updatedHistory[todayIndex] = todayRecord;
    } else {
      updatedHistory.push(todayRecord);
    }

    const dataToSave = {
      savedIntake: newIntake,
      savedGoal: newGoal,
      savedDate: todayStr,
      savedHistory: updatedHistory,
    };

    localStorage.setItem('waterTrackerData', JSON.stringify(dataToSave));
    setHistory(updatedHistory);
  };

  const handleAddWater = (amount) => {
    const newIntake = intake + amount;
    setIntake(newIntake);
    saveData(newIntake, goal, history);

    document.body.classList.add('pulse-effect');
    setTimeout(() => {
      document.body.classList.remove('pulse-effect');
    }, 300);
  };

  const handleUpdateGoal = (newGoal) => {
    setGoal(newGoal);
    saveData(intake, newGoal, history);
  };

  const handleReset = () => {
    setIntake(0);
    saveData(0, goal, history);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Stay Hydrated.</h1>
        <p>Your daily water intake tracker.</p>

        <div className="tab-controls">
          <button
            className={`tab-btn ${currentTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={`tab-btn ${currentTab === 'history' ? 'active' : ''}`}
            onClick={() => setCurrentTab('history')}
          >
            History
          </button>
        </div>
      </header>

      <main className="app-content">
        {currentTab === 'dashboard' ? (
          <>
            <WaterProgress current={intake} goal={goal} />
            <div className="controls-wrapper">
              <IntakeControls onAddWater={handleAddWater} />
              <SettingsPanel
                goal={goal}
                onUpdateGoal={handleUpdateGoal}
                onReset={handleReset}
              />
            </div>
          </>
        ) : (
          <HistoryTab history={history} />
        )}
      </main>

      <footer className="app-footer">
        <p>Made with ❤️ to keep you healthy</p>
      </footer>
    </div>
  );
}

export default App;
