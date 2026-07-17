import React, { useState, useEffect } from 'react';
import './App.css';
import Quiz from './components/Quiz';
import Learning from './components/Learning';

function App() {
  const [activeTab, setActiveTab] = useState('quiz');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/questions.json')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading questions:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="app loading">Loading NSB Quiz...</div>;
  }

  if (!data) {
    return <div className="app error">Error loading questions. Please refresh the page.</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔬 NSB Middle School Quiz</h1>
        <p>National Science Bowl Questions</p>
      </header>

      <nav className="tab-nav">
        <button
          className={`tab-button ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('quiz')}
        >
          📝 Quiz
        </button>
        <button
          className={`tab-button ${activeTab === 'learning' ? 'active' : ''}`}
          onClick={() => setActiveTab('learning')}
        >
          📚 Learning Guides
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'quiz' && <Quiz data={data} />}
        {activeTab === 'learning' && <Learning data={data} />}
      </main>

      <footer className="app-footer">
        <p>© 2024 NSB Quiz | Study Guide for Middle School Science</p>
      </footer>
    </div>
  );
}

export default App;
