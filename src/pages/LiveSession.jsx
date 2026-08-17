import { useState, useEffect, useRef } from 'react';
import './livesession.css';

// Mock transcript script : stand-in for the real live transcription feed.
// L will replace this with real-time data from the Zoom RTMS / bot connection.
const LIVE_SCRIPT = [
  { speaker: 'Aroha', time: '10:00', text: "Kia ora koutou, welcome everyone to today's hui." },
  { speaker: 'Mikaere', time: '10:01', text: 'Tēnā koe Aroha. Can we start with a quick round of updates?' },
  { speaker: 'Aroha', time: '10:01', text: "Āe, pai tēnā. I'll go first : the Papa Reo integration is progressing well." },
  { speaker: 'Rangi', time: '10:02', text: 'Ka pai. On my end, the Zoom RTMS connection is now stable.' },
  { speaker: 'Mikaere', time: '10:03', text: "Good stuff. Let's move to the next item on the agenda." },
];

function IconStop() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
    </svg>
  );
}

function IconSettings() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

// onStop({ transcript }) is called with whatever lines had played when stopped.
export default function LiveSession({ session, onStop }) {
  const [status, setStatus] = useState('connecting'); // 'connecting' | 'recording'
  const [transcript, setTranscript] = useState([]);
  const [showTyping, setShowTyping] = useState(false);
  const transcriptEndRef = useRef(null);
  const timerRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    // Simulated connect delay : replace with real RTMS/bot connection handshake.
    const connectTimer = setTimeout(() => {
      setStatus('recording');
      playNextLine();
    }, 1400);

    return () => {
      clearTimeout(connectTimer);
      clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript, showTyping]);

  function playNextLine() {
    setShowTyping(true);

    if (indexRef.current >= LIVE_SCRIPT.length) {
      // Script exhausted : keep showing "Transcribing…" as if still live.
      timerRef.current = setTimeout(playNextLine, 3000);
      return;
    }

    timerRef.current = setTimeout(() => {
      const line = LIVE_SCRIPT[indexRef.current];
      setTranscript((prev) => [...prev, line]);
      setShowTyping(false);
      indexRef.current += 1;
      timerRef.current = setTimeout(playNextLine, 1800);
    }, 1600);
  }

  function handleStop() {
    clearTimeout(timerRef.current);
    onStop?.({ transcript: transcript.length ? transcript : LIVE_SCRIPT });
  }

  return (
    <div className="ls-page">
      <div className="ls-content">
        <div className="ls-card">
          <div className="ls-head">
            <div>
              <p className="ls-title">{session?.name || ':'}</p>
              <p className="ls-sub">
                {status === 'connecting'
                  ? `Connecting via ${session?.captureMethod === 'rtms' ? 'Zoom RTMS' : 'meeting bot'}…`
                  : 'Started just now'}
              </p>
            </div>
            <div className={`ls-status-pill ${status}`}>
              <span className="ls-status-dot" />
              <span>{status === 'connecting' ? 'Connecting' : 'Recording'}</span>
            </div>
          </div>

          <div className="ls-controls">
            <button className="ls-btn danger" disabled={status !== 'recording'} onClick={handleStop}>
              <IconStop />
              Stop session
            </button>
            <button className="ls-btn ghost icon-only" type="button">
              <IconSettings />
            </button>
          </div>

          <div className="ls-transcript-box">
            <p className="ls-transcript-label">Live transcript</p>
            <div className="ls-transcript-list">
              {transcript.length === 0 && !showTyping && (
                <p className="ls-placeholder-empty">Waiting for audio…</p>
              )}
              {transcript.map((t, i) => (
                <div key={i}>
                  <p className="ls-line-speaker">{t.speaker}: {t.time}</p>
                  <p className="ls-line-text">{t.text}</p>
                </div>
              ))}
              {showTyping && (
                <div className="ls-typing">
                  <span></span><span></span><span></span>
                  <p>Transcribing…</p>
                </div>
              )}
              <div ref={transcriptEndRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}