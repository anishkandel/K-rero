import { useState } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import NewSession from './pages/NewSession';
import LiveSession from './pages/LiveSession';
import Detail from './pages/Detail'; // ADDED
import './pages/app-toast.css'; // ADDED


const MOCK_SESSIONS = [
  {
    id: 1,
    name: 'Weekly te reo hui',
    tags: 'English, te reo Māori',
    date: '18 Aug',
    duration: '42 min',
    status: 'complete',
    transcript: [
      { speaker: 'Aroha', time: '10:02', text: "Kia ora koutou, welcome everyone to today's hui." },
      { speaker: 'Mikaere', time: '10:02', text: "Tēnā koe Aroha. Before we start, can we run through last week's action items?" },
      { speaker: 'Aroha', time: '10:03', text: "Āe, pai tēnā. I'll share my screen so everyone can follow along." },
    ],
  },
  {
    id: 2,
    name: 'Whānau catch-up',
    tags: 'Te reo Māori',
    date: '15 Aug',
    duration: '28 min',
    status: 'complete',
    transcript: [
      { speaker: 'Hēmi', time: '14:00', text: 'Kia ora e whanaunga, kei te pēhea koe?' },
      { speaker: 'Rangi', time: '14:01', text: 'Kei te pai ahau, nāu?' },
    ],
  },
];

export default function App() {
  // CHANGED: added 'detail' as a view state
  const [authView, setAuthView] = useState('login'); // 'login' | 'signup' | 'app' | 'new-session' | 'live-session' | 'detail'
  const [user, setUser] = useState(null);
  const [sessions, setSessions] = useState(MOCK_SESSIONS);
  const [pendingSession, setPendingSession] = useState(null);
  const [nextId, setNextId] = useState(3);
  const [selectedSessionId, setSelectedSessionId] = useState(null); // ADDED
  const [toast, setToast] = useState(''); // ADDED

  // ADDED: simple toast helper, auto-clears after 2.2s (matches mockup timing)
  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  }

  if (authView === 'login') {
    return (
      <Login
        onLoginSuccess={(u) => {
          setUser(u);
          setAuthView('app');
        }}
        onSwitchToSignup={() => setAuthView('signup')}
      />
    );
  }

  if (authView === 'signup') {
    return (
      <Signup
        onSignupSuccess={(u) => {
          setUser(u);
          setAuthView('app');
        }}
        onSwitchToLogin={() => setAuthView('login')}
      />
    );
  }

  if (authView === 'new-session') {
    return (
      <NewSession
        onBack={() => setAuthView('app')}
        onStart={(details) => {
          setPendingSession(details);
          setAuthView('live-session');
        }}
      />
    );
  }

  if (authView === 'live-session') {
    return (
      <LiveSession
        session={pendingSession}
        onStop={({ transcript }) => {
          const newSession = {
            id: nextId,
            name: pendingSession?.name || 'Untitled session',
            tags: 'English, te reo Māori',
            date: 'Today',
            duration: Math.max(1, transcript.length * 2) + ' min',
            status: 'complete',
            transcript,
          };
          setSessions((prev) => [...prev, newSession]);
          setNextId((id) => id + 1);
          setPendingSession(null);
          setAuthView('app');
          showToast('Session saved to your dashboard'); // ADDED
        }}
      />
    );
  }

  // ADDED: detail view
  if (authView === 'detail') {
    const session = sessions.find((s) => s.id === selectedSessionId);
    return (
      <>
        <Detail
          session={session}
          onBack={() => setAuthView('app')}
          onExported={(filename) => showToast('Downloaded ' + filename)}
        />
        {toast && <div className="app-toast">{toast}</div>}
      </>
    );
  }

  // Logged in — dashboard
  return (
    <>
      <Dashboard
        user={user}
        sessions={sessions}
        onNewSession={() => setAuthView('new-session')}
        onOpenSession={(id) => {
          setSelectedSessionId(id);
          setAuthView('detail');
        }}
        onLogout={() => { setUser(null); setAuthView('login'); }}
      />
      {toast && <div className="app-toast">{toast}</div>}
    </>
  );
}