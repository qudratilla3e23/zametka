import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const App = () => {
  // --- STATES ---
  const [balance, setBalance] = useState(Number(localStorage.getItem('balance')) || 0);
  const [transactions, setTransactions] = useState(JSON.parse(localStorage.getItem('tx')) || []);
  const [pills, setPills] = useState(JSON.parse(localStorage.getItem('pills')) || []);
  const [inputVal, setInputVal] = useState({ text: '', amount: '', pillName: '', time: '' });

  // --- LOCAL STORAGE SYNC ---
  useEffect(() => {
    localStorage.setItem('balance', balance);
    localStorage.setItem('tx', JSON.stringify(transactions));
    localStorage.setItem('pills', JSON.stringify(pills));
  }, [balance, transactions, pills]);

  // --- FINANCE LOGIC ---
  const addTransaction = (e) => {
    e.preventDefault();
    const newTx = { id: Date.now(), text: inputVal.text, amount: +inputVal.amount };
    setTransactions([newTx, ...transactions]);
    setBalance(prev => prev + newTx.amount);
    setInputVal({ ...inputVal, text: '', amount: '' });
  };

  // --- HEALTH LOGIC ---
  const addPill = () => {
    if (inputVal.pillName && inputVal.time) {
      setPills([...pills, { id: Date.now(), name: inputVal.pillName, time: inputVal.time, taken: false }]);
      setInputVal({ ...inputVal, pillName: '', time: '' });
    }
  };

  return (
    <div className="pro-app">
      <header className="main-header">
        <h1>Life<span>Assistant</span></h1>
        <div className="balance-card">
          <small>Umumiy Hisob</small>
          <h2>{balance.toLocaleString()} so'm</h2>
        </div>
      </header>

      <div className="grid-container">
        {/* FINANCE SECTION */}
        <section className="glass-panel">
          <h3>💰 Moliya Nazorati</h3>
          <form onSubmit={addTransaction}>
            <input 
              placeholder="Nima uchun? (Masalan: Bozor)" 
              value={inputVal.text}
              onChange={e => setInputVal({...inputVal, text: e.target.value})}
              required
            />
            <input 
              type="number" 
              placeholder="Summa (+ kirim, - chiqim)" 
              value={inputVal.amount}
              onChange={e => setInputVal({...inputVal, amount: e.target.value})}
              required
            />
            <button type="submit" className="add-btn">Qo'shish</button>
          </form>

          <div className="list-scroll">
            {transactions.map(t => (
              <div key={t.id} className={`list-item ${t.amount > 0 ? 'plus' : 'minus'}`}>
                <span>{t.text}</span>
                <b>{t.amount > 0 ? '+' : ''}{t.amount}</b>
              </div>
            ))}
          </div>
        </section>

        {/* HEALTH SECTION */}
        <section className="glass-panel">
          <h3>💊 Dori Eslatmasi</h3>
          <div className="pill-form">
            <input 
              placeholder="Dori nomi" 
              value={inputVal.pillName}
              onChange={e => setInputVal({...inputVal, pillName: e.target.value})}
            />
            <input 
              type="time" 
              value={inputVal.time}
              onChange={e => setInputVal({...inputVal, time: e.target.value})}
            />
            <button onClick={addPill} className="pill-btn">Eslatma qo'shish</button>
          </div>

          <div className="list-scroll">
            {pills.map(p => (
              <div key={p.id} className="pill-item">
                <div>
                  <strong>{p.name}</strong>
                  <p>Vaqti: {p.time}</p>
                </div>
                <button onClick={() => setPills(pills.filter(x => x.id !== p.id))}>✅</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;