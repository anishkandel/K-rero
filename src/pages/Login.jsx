import { useState } from 'react';
import './auth.css';

// Mock user store — stand-in for a real backend auth check.
// L will swap this out for an actual API call to the backend service.
const MOCK_USERS = [
  { email: 'kady@gmail.com', password: '1234' },
];

function IconEye({ open }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.3 5.3A11 11 0 0 1 12 5c7 0 11 7 11 7a13.6 13.6 0 0 1-3.2 3.9M6.5 6.6C3.7 8.4 2 12 2 12s4 7 11 7a10.6 10.6 0 0 0 3.4-.6" />
    </svg>
  );
}

export default function Login({ onLoginSuccess, onSwitchToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  function validate() {
    const next = {};
    if (!email.trim()) next.email = 'Enter your email address';
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address';
    if (!password) next.password = 'Enter your password';
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    // Simulated network delay — replace with a real POST /auth/login call.
    setTimeout(() => {
      setLoading(false);
      const match = MOCK_USERS.find(
        (u) => u.email === email.trim().toLowerCase() && u.password === password
      );
      if (!match) {
        setServerError("That email or password doesn't match an account.");
        return;
      }
      onLoginSuccess?.({ email: match.email });
    }, 900);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-mark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 1a4 4 0 0 0-4 4v6a4 4 0 0 0 8 0V5a4 4 0 0 0-4-4Z" />
              <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M9 22h6" />
            </svg>
          </div>
          <span className="auth-brand-name">Kaituhi Kōrero</span>
        </div>

        <h1 className="auth-heading">Welcome back</h1>
        <p className="auth-subheading">Log in to view and manage your transcripts.</p>

        {serverError && <div className="auth-banner-error">{serverError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <div className={`auth-input-wrap ${errors.email ? 'has-error' : ''}`}>
              <input
                id="login-email"
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && <p className="auth-field-error">{errors.email}</p>}
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <div className={`auth-input-wrap ${errors.password ? 'has-error' : ''}`}>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="auth-toggle-visibility"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <IconEye open={showPassword} />
              </button>
            </div>
            {errors.password && <p className="auth-field-error">{errors.password}</p>}
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading && <span className="auth-spinner" />}
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p style={{ fontSize: 12, color: 'var(--ink-400)', marginTop: 14, textAlign: 'center' }}>
          Demo login: kady@gmail.com / 1234
        </p>

        <div className="auth-switch">
          Don't have an account?{' '}
          <button type="button" onClick={onSwitchToSignup}>Sign up</button>
        </div>
      </div>
    </div>
  );
}
