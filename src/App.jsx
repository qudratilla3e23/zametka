import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const App = () => {
  // --- JAVASCRIPT: HOLATLAR (STATE) ---
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem('tasks')) || []);
  const [taskInput, setTaskInput] = useState('');
  const [waterInterval, setWaterInterval] = useState(Number(localStorage.getItem('water')) || 0);
  const [mood, setMood] = useState(localStorage.getItem('mood') || '😊');

  // --- JAVASCRIPT: MA'LUMOTLARNI SAQLASH ---
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('water', waterInterval);
    localStorage.setItem('mood', mood);
  }, [tasks, waterInterval, mood]);

  // --- JAVASCRIPT: FUNKSIYALAR ---
  const addTask = () => {
    if (taskInput.trim()) {
      setTasks([...tasks, { id: Date.now(), text: taskInput, completed: false }]);
      setTaskInput('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="utility-app">
      <header className="app-header">
        <h1>XAYRLI KUN! <span>{mood}</span></h1>
        <p>Bugun o'zingizni qanday his qilyapsiz?</p>
        <div className="mood-picker">
          {['😊', '😎', '😴', '😟', '🔥'].map(m => (
            <button key={m} onClick={() => setMood(m)} className={mood === m ? 'active' : ''}>{m}</button>
          ))}
        </div>
      </header>

      <div className="dashboard-grid">
        {/* 1. VAZIFA BOSHQARUVI */}
        <section className="card tasks-card">
          <h3>Kunlik Vazifalar</h3>
          <div className="input-group">
            <input 
              value={taskInput} 
              onChange={(e) => setTaskInput(e.target.value)} 
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="Yangi vazifa..." 
            />
            <button onClick={addTask}>+</button>
          </div>
          <ul className="task-list">
            <AnimatePresence>
              {tasks.map(task => (
                <motion.li 
                  key={task.id} 
                  initial={{ x: -20, opacity: 0 }} 
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 20, opacity: 0 }}
                  className={task.completed ? 'completed' : ''}
                >
                  <span onClick={() => toggleTask(task.id)}>{task.text}</span>
                  <button onClick={() => deleteTask(task.id)}>🗑️</button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </section>

        {/* 2. SUV ICHISH MONITORI */}
        <section className="card water-card">
          <h3>Suv Balansi</h3>
          <div className="water-progress">
            <div className="wave" style={{ height: `${(waterInterval / 8) * 100}%` }}></div>
            <span className="water-text">{waterInterval} / 8 stakan</span>
          </div>
          <div className="water-controls">
            <button onClick={() => setWaterInterval(Math.max(0, waterInterval - 1))}>-</button>
            <button onClick={() => setWaterInterval(Math.min(20, waterInterval + 1))}>+</button>
          </div>
          <p className="hint">Kuniga 8 stakan suv ichish tavsiya etiladi.</p>
        </section>

        {/* 3. FOYDALI MASLAHAT (RANDOM) */}
        <section className="card tip-card">
          <h3>Kun Maslahati</h3>
          <p>"Muvaffaqiyat kichik odatlarning har kuni takrorlanishidan kelib chiqadi."</p>
          <small>— James Clear</small>
        </section>
      </div>
    </div>
  );
};

export default App;