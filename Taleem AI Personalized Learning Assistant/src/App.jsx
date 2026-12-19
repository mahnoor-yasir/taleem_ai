import { useState } from 'react';
import Settings from './components/Settings.jsx';
import ExplainTab from './components/ExplainTab.jsx';
import SummarizeTab from './components/SummarizeTab.jsx';
import QuizTab from './components/QuizTab.jsx';

const TABS = [
  ['explain', 'Explain'],
  ['summarize', 'Summarize'],
  ['quiz', 'Practice MCQs']
];

export default function App() {
  const [tab, setTab] = useState('explain');
  const [language, setLanguage] = useState('english');
  const [level, setLevel] = useState('Matric (Class 9-10)');

  const shared = { language, level };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap">
          <div className="brand">
            <span className="logo" aria-hidden="true">T</span>
            <div>
              <h1>TaleemAI</h1>
              <p>Personalized learning assistant</p>
            </div>
          </div>
          <Settings language={language} setLanguage={setLanguage} level={level} setLevel={setLevel} />
        </div>
      </header>

      <main id="main" className="wrap">
        <nav className="tabs" role="tablist" aria-label="Tools">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              className={tab === id ? 'tab active' : 'tab'}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === 'explain' && <ExplainTab {...shared} />}
          {tab === 'summarize' && <SummarizeTab {...shared} />}
          {tab === 'quiz' && <QuizTab {...shared} />}
        </div>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>
            TaleemAI is a student prototype built for the AI for Civic Solutions Hackathon 2026. It is not an official education service.
            Do not enter personal or confidential information.
          </p>
        </div>
      </footer>
    </>
  );
}
