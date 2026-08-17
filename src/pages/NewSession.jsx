import { useState } from 'react';
import './newsession.css';

function IconArrowLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

function IconPlay() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 4l12 8-12 8V4Z" />
    </svg>
  );
}

// onStart({ name, captureMethod, link }) is called once validation passes.
export default function NewSession({ onBack, onStart }) {
  const [name, setName] = useState('');
  const [captureMethod, setCaptureMethod] = useState('rtms');
  const [link, setLink] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const next = {};
    if (!name.trim()) next.name = 'Enter a meeting name first';
    if (captureMethod === 'bot' && !link.trim()) next.link = 'Enter a meeting link first';
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onStart?.({ name: name.trim(), captureMethod, link: link.trim() });
  }

  return (
    <div className="ns-page">
      <div className="ns-content">
        <span className="ns-back-link" onClick={onBack}>
          <IconArrowLeft />
          Back to dashboard
        </span>

        <div className="ns-form-card">
          <h2>Start a new session</h2>
          <p className="ns-subhead">Connect a Zoom meeting for live transcription.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="ns-field">
              <label htmlFor="ns-name">Meeting name</label>
              <input
                id="ns-name"
                type="text"
                placeholder="e.g. Weekly te reo hui"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <p className="ns-field-error">{errors.name}</p>}
            </div>

            <div className="ns-field">
              <label>Capture method</label>
              <div className="ns-radio-group">
                <div
                  className={`ns-radio-opt ${captureMethod === 'rtms' ? 'selected' : ''}`}
                  onClick={() => setCaptureMethod('rtms')}
                >
                  <p className="t">RTMS</p>
                  <p className="d">Auto-linked, no meeting ID needed</p>
                </div>
                <div
                  className={`ns-radio-opt ${captureMethod === 'bot' ? 'selected' : ''}`}
                  onClick={() => setCaptureMethod('bot')}
                >
                  <p className="t">Bot join</p>
                  <p className="d">Bot joins via meeting link</p>
                </div>
              </div>
            </div>

            {captureMethod === 'bot' && (
              <div className="ns-field">
                <label htmlFor="ns-link">Zoom meeting link</label>
                <input
                  id="ns-link"
                  type="text"
                  placeholder="https://zoom.us/j/..."
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                />
                {errors.link && <p className="ns-field-error">{errors.link}</p>}
              </div>
            )}

            <button type="submit" className="ns-submit">
              <IconPlay />
              Start session
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}