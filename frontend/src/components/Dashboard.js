import React from 'react';

export default function Dashboard({ streak, tasks, quote, refreshQuote }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="dashboard glass">
      <div className="streak">
        <h3>🔥 Streak</h3>
        <p>{streak} tasks completed!</p>
      </div>
      <div className="progress">
        <h3>Progress</h3>
        <div className="bar">
          <div className="fill" style={{ width: `${percent}%` }} />
        </div>
        <p>{percent}% done</p>
      </div>
      {quote && (
        <div className="quote glass">
          <p>“{quote}”</p>
          <button onClick={refreshQuote}>New quote</button>
        </div>
      )}
    </div>
  );
}
