import { useState } from 'react';
import './auth.css';

// Mock "existing accounts" list, just so we can simulate a taken-email error.
// L will replace this whole flow with a real POST /auth/signup call.
const MOCK_EXISTING_EMAILS = ['kady@gmail.com'];

export default function Signup({ onSignupSuccess, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function validate() {
    const next = {};
    if (!name.trim()) next.name = 'Enter your name';
    if (!email.trim()) next.email = 'Enter your email address';
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address';
    if (!password) next.password = 'Create a password';
    else if (password.length < 8) next.password = 'Use at least 8 characters';
    if (confirmPassword !== password) next.confirmPassword = "Passwords don't match";
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (MOCK_EXISTING_EMAILS.includes(email.trim().toLowerCase())) {
        setServerError('An account with that email already exists.');
        return;
      }
      setSuccess(true);
      setTimeout(() => {
        onSignupSuccess?.({ name: name.trim(), email: email.trim() });
      }, 900);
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

        <h1 className="auth-heading">Create your account</h1>
        <p className="auth-subheading">Start transcribing your first hui in minutes.</p>

        {serverError && <div className="auth-banner-error">{serverError}</div>}
        {success && (
          <div className="auth-banner-success">
            Account created — taking you to your dashboard…
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="signup-name">Full name</label>
            <div className={`auth-input-wrap ${errors.name ? 'has-error' : ''}`}>
              <input
                id="signup-name"
                type="text"
                placeholder="Aroha Ngata"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            {errors.name && <p className="auth-field-error">{errors.name}</p>}
          </div>

          <div className="auth-field">
            <label htmlFor="signup-email">Email</label>
            <div className={`auth-input-wrap ${errors.email ? 'has-error' : ''}`}>
              <input
                id="signup-email"
                type="email"
                placeholder="you@tehiku.co.nz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && <p className="auth-field-error">{errors.email}</p>}
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>
            <div className={`auth-input-wrap ${errors.password ? 'has-error' : ''}`}>
              <input
                id="signup-password"
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {errors.password && <p className="auth-field-error">{errors.password}</p>}
          </div>

          <div className="auth-field">
            <label htmlFor="signup-confirm">Confirm password</label>
            <div className={`auth-input-wrap ${errors.confirmPassword ? 'has-error' : ''}`}>
              <input
                id="signup-confirm"
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            {errors.confirmPassword && <p className="auth-field-error">{errors.confirmPassword}</p>}
          </div>

          <button type="submit" className="auth-submit" disabled={loading || success}>
            {loading && <span className="auth-spinner" />}
            {loading ? 'Creating account…' : success ? 'Account created' : 'Sign up'}
          </button>
        </form>

        <div className="auth-switch">
          Already have an account?{' '}
          <button type="button" onClick={onSwitchToLogin}>Log in</button>
        </div>
      </div>
    </div>
  );
}
