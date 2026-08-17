import './detail.css';

function IconArrowLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

function IconFileText() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}

function IconDownload() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  );
}

// Builds the plain-text body shared by both export formats.
function buildTranscriptBody(session) {
  return session.transcript
    .map((t) => `${t.speaker} — ${t.time}\n${t.text}\n`)
    .join('\n');
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function Detail({ session, onBack, onExported }) {
  if (!session) return null;

  function handleExport(format) {
    const body = buildTranscriptBody(session);
    const safeName = session.name.replace(/\s+/g, '_');
    let blob, filename;

    if (format === 'txt') {
      blob = new Blob([body], { type: 'text/plain' });
      filename = `${safeName}.txt`;
    } else {
      // .doc via HTML wrapper — matches the mockup's approach (not a real .docx).
      const html = `<html><body><h2>${session.name}</h2><pre style="font-family:sans-serif;white-space:pre-wrap;">${body}</pre></body></html>`;
      blob = new Blob([html], { type: 'application/msword' });
      filename = `${safeName}.doc`;
    }

    downloadBlob(blob, filename);
    onExported?.(filename);
  }

  return (
    <div className="dt-page">
      <div className="dt-content">
        <span className="dt-back-link" onClick={onBack}>
          <IconArrowLeft />
          Back to dashboard
        </span>

        <div className="dt-card">
          <div className="dt-head">
            <div>
              <p className="dt-title">{session.name}</p>
              <p className="dt-sub">{session.date} — {session.duration}</p>
            </div>
            <span className={`dt-badge ${session.status}`}>
              {session.status === 'complete' ? 'Complete' : 'Processing'}
            </span>
          </div>

          <div className="dt-transcript-box">
            <div className="dt-transcript-list">
              {session.transcript.map((t, i) => (
                <div key={i}>
                  <p className="dt-line-speaker">{t.speaker} — {t.time}</p>
                  <p className="dt-line-text">{t.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="dt-export-row">
            <button className="dt-btn ghost" onClick={() => handleExport('docx')}>
              <IconFileText />
              Export .docx
            </button>
            <button className="dt-btn ghost" onClick={() => handleExport('txt')}>
              <IconDownload />
              Export .txt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}