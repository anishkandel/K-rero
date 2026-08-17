
// REMOVED: the `useState` import (no longer needed) and the whole
// MOCK_SESSIONS array — sessions now come from App.jsx as a prop.
import './dashboard.css';

function IconPlus() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

// "42 min" -> 42. Falls back to 0 if the string doesn't parse.
function parseMinutes(duration) {
  const match = /(\d+)/.exec(duration || '');
  return match ? parseInt(match[1], 10) : 0;
}

function formatTotalDuration(sessions) {
  const totalMin = sessions.reduce((sum, s) => sum + parseMinutes(s.duration), 0);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
}

// CHANGED: `sessions` is now a required prop, not local state.
export default function Dashboard({ sessions, onNewSession, onOpenSession, user, onLogout }) {
  return (
    <div className="dash-page">
      <div className="dash-topbar">
        <div className="dash-brand">
          <div className="dash-brand-mark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 1a4 4 0 0 0-4 4v6a4 4 0 0 0 8 0V5a4 4 0 0 0-4-4Z" />
              <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M9 22h6" />
            </svg>
          </div>
          <span className="dash-brand-name">Kaituhi Kōrero</span>
        </div>
        <button className="dash-avatar" onClick={onLogout} title="Log out">
          {(user?.email?.[0] || 'A').toUpperCase()}
        </button>
      </div>

      <div className="dash-content">
        <div className="dash-head">
          <div>
            <h1>Your sessions</h1>
            <p>Transcripts from your Zoom meetings</p>
          </div>
          <button className="dash-btn" onClick={onNewSession}>
            <IconPlus />
            New session
          </button>
        </div>

        <div className="dash-stat-grid">
          <div className="dash-stat-card">
            <p className="label">Sessions this week</p>
            <p className="value">{sessions.length}</p>
          </div>
          <div className="dash-stat-card">
            <p className="label">Total transcribed</p>
            <p className="value">{formatTotalDuration(sessions)}</p>
          </div>
          <div className="dash-stat-card">
            <p className="label">Avg. accuracy est.</p>
            <p className="value">91%</p>
          </div>
        </div>

        <div className="dash-table">
          <div className="dash-row dash-row-head">
            <div className="col-name">Meeting</div>
            <div className="col">Date</div>
            <div className="col">Duration</div>
            <div className="col">Status</div>
            <div className="col-action" />
          </div>

          {sessions.length === 0 ? (
            <div className="dash-empty">No sessions yet. Start your first one above.</div>
          ) : (
            sessions
              .slice()
              .reverse()
              .map((s) => (
                <div key={s.id} className="dash-row" onClick={() => onOpenSession?.(s.id)}>
                  <div className="col-name">
                    <p className="name">{s.name}</p>
                    <p className="sub">{s.tags}</p>
                  </div>
                  <div className="col">{s.date}</div>
                  <div className="col">{s.duration}</div>
                  <div className="col">
                    <span className={`dash-badge ${s.status}`}>
                      {s.status === 'complete' ? 'Complete' : 'Processing'}
                    </span>
                  </div>
                  <div className="col-action">
                    <IconArrow />
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
}