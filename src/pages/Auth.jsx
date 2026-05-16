import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Shield, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import './Auth.css';

/* ── Social buttons shared ── */
const SocialButtons = ({ label = 'or connect with' }) => (
  <div className="social-section">
    <div className="divider-row">
      <span className="divider-line"></span>
      <span className="divider-text">{label}</span>
      <span className="divider-line"></span>
    </div>
    <div className="social-buttons">
      <button className="social-btn" type="button">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Google
      </button>
      <button className="social-btn" type="button">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
        </svg>
        GitHub
      </button>
    </div>
  </div>
);

/* ── Error Banner ── */
const ErrorBanner = ({ message }) =>
  message ? (
    <div className="auth-error">
      <span>⚠</span> {message}
    </div>
  ) : null;

/* ── Success Banner ── */
const SuccessBanner = ({ message }) =>
  message ? (
    <div className="auth-success">
      <span>✓</span> {message}
    </div>
  ) : null;

/* ============================================================
   LOGIN FORM
   ============================================================ */
const LoginForm = ({ onForgot, onRegister }) => {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [showPwd, setShowPwd]   = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [form, setForm]         = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: err } = await signIn({ email: form.email, password: form.password });

    setLoading(false);

    if (err) {
      if (err.message.includes('Invalid login credentials')) {
        setError('Email ou senha incorretos. Tente novamente.');
      } else if (err.message.includes('Email not confirmed')) {
        setError('Confirme seu email antes de entrar. Verifique sua caixa de entrada.');
      } else {
        setError(err.message);
      }
      return;
    }

    navigate('/');
  };

  return (
    <div className="auth-page login-page">
      <div className="login-bg">
        <div className="login-orb tl"></div>
        <div className="login-orb br"></div>
        <div className="login-grid"></div>
      </div>

      <div className="auth-logo" onClick={() => navigate('/')}>
        <h1 className="logo-serif">Atelier</h1>
        <span className="logo-sub">DIGITAL SANCTUARY</span>
      </div>

      <div className="auth-card login-card">
        <h2>Welcome back</h2>
        <p className="auth-sub">Access your curated intellectual sanctuary.</p>

        <ErrorBanner message={error} />

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrap">
              <Mail size={15} className="input-icon" />
              <input
                type="email"
                placeholder="name@atelier.digital"
                value={form.email}
                onChange={e => { setForm({ ...form, email: e.target.value }); setError(''); }}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <div className="label-row">
              <label>Password</label>
              <button type="button" className="inline-link" onClick={onForgot}>Forgot password?</button>
            </div>
            <div className="input-wrap">
              <Lock size={15} className="input-icon" />
              <input
                type={showPwd ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={e => { setForm({ ...form, password: e.target.value }); setError(''); }}
                required
                autoComplete="current-password"
              />
              <button type="button" className="eye-btn" onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <label className="checkbox-row">
            <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
            <span>Keep me signed in for 30 days</span>
          </label>

          <button type="submit" className={`auth-submit${loading ? ' loading' : ''}`} disabled={loading}>
            {loading
              ? <span className="spinner"></span>
              : <><span>Enter Sanctuary</span><ArrowRight size={16} /></>
            }
          </button>
        </form>

        <SocialButtons />
      </div>

      <div className="auth-page-footer">
        <p>
          New to the digital atelier?{' '}
          <button className="inline-link bold" onClick={onRegister}>Request an invitation</button>
        </p>
        <div className="footer-policy">
          <a href="#">PRIVACY</a><span>|</span>
          <a href="#">TERMS</a><span>|</span>
          <a href="#">CONTACT</a>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   FORGOT PASSWORD FORM
   ============================================================ */
const ForgotForm = ({ onBack }) => {
  const { resetPassword } = useAuth();

  const [email, setEmail]     = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);
  const [error, setError]     = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: err } = await resetPassword(email);
    setLoading(false);

    if (err) {
      setError(err.message);
      return;
    }

    setSent(true);
  };

  return (
    <div className="auth-page forgot-page">
      <div className="forgot-bg"><div className="forgot-grid"></div></div>

      <div className="auth-card forgot-card">
        <div className="forgot-brand">
          <h1 className="logo-serif lg">Atelier Digital</h1>
          <span className="logo-sub">DIGITAL SANCTUARY</span>
        </div>

        {sent ? (
          <div className="sent-confirmation">
            <div className="sent-icon">✓</div>
            <h2>Check your email</h2>
            <p>We sent recovery instructions to <strong>{email}</strong></p>
            <button className="auth-submit" style={{ marginTop: '1.5rem' }} onClick={onBack}>
              <ArrowLeft size={15} /> Back to Login
            </button>
          </div>
        ) : (
          <>
            <h2>Password Recovery</h2>
            <p className="auth-sub centered">
              Enter the email address associated with your account and we'll send you instructions to reset your password.
            </p>

            <ErrorBanner message={error} />

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrap">
                  <Mail size={15} className="input-icon" />
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError(''); }}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>
              <button type="submit" className={`auth-submit${loading ? ' loading' : ''}`} disabled={loading}>
                {loading
                  ? <span className="spinner"></span>
                  : <><span>Send Instructions</span><ArrowRight size={16} /></>
                }
              </button>
            </form>

            <button className="back-link" onClick={onBack}>
              <ArrowLeft size={14} /> Back to login
            </button>
          </>
        )}
      </div>

      <div className="auth-page-footer">
        <p>Need help? <span className="inline-link bold">Contact Sanctuary Support</span></p>
      </div>

      <span className="secure-badge">SECURE ACCESS</span>
    </div>
  );
};

/* ============================================================
   REGISTER FORM
   ============================================================ */
const RegisterForm = ({ onLogin }) => {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [showPwd, setShowPwd]         = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed]           = useState(false);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [success, setSuccess]         = useState('');
  const [form, setForm]               = useState({ name: '', email: '', password: '', confirm: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!agreed) { setError('You must accept the Terms of Service to continue.'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }

    setLoading(true);
    const { data, error: err } = await signUp({
      name: form.name,
      email: form.email,
      password: form.password,
    });
    setLoading(false);

    if (err) {
      if (err.message.includes('already registered') || err.message.includes('already exists')) {
        setError('This email is already registered. Try logging in instead.');
      } else {
        setError(err.message);
      }
      return;
    }

    // Supabase may require email confirmation
    if (data?.user?.identities?.length === 0) {
      setError('This email is already registered. Try logging in instead.');
      return;
    }

    setSuccess('Account created! Check your email to confirm before signing in.');
    setForm({ name: '', email: '', password: '', confirm: '' });
    setAgreed(false);
  };

  return (
    <div className="auth-page register-page">
      <div className="register-bg"><div className="register-grid"></div></div>

      <div className="register-logo" onClick={() => navigate('/')}>
        <h1 className="logo-serif">Atelier <span className="logo-digital">DIGITAL</span></h1>
      </div>

      <div className="auth-card register-card">
        <h2>Create your sanctuary</h2>
        <p className="auth-sub centered">Begin your journey into the digital collective.</p>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>FULL NAME</label>
            <div className="input-wrap">
              <User size={15} className="input-icon" />
              <input
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={e => { setForm({ ...form, name: e.target.value }); setError(''); }}
                required
                autoComplete="name"
              />
            </div>
          </div>

          <div className="form-group">
            <label>INSTITUTIONAL EMAIL</label>
            <div className="input-wrap">
              <Mail size={15} className="input-icon" />
              <input
                type="email"
                placeholder="name@atelier.digital"
                value={form.email}
                onChange={e => { setForm({ ...form, email: e.target.value }); setError(''); }}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>PASSWORD</label>
              <div className="input-wrap">
                <Lock size={15} className="input-icon" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => { setForm({ ...form, password: e.target.value }); setError(''); }}
                  required
                  autoComplete="new-password"
                />
                <button type="button" className="eye-btn" onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>
            <div className="form-group">
              <label>CONFIRM</label>
              <div className="input-wrap">
                <Shield size={15} className="input-icon" />
                <input
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.confirm}
                  onChange={e => { setForm({ ...form, confirm: e.target.value }); setError(''); }}
                  required
                  autoComplete="new-password"
                />
                <button type="button" className="eye-btn" onClick={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={agreed}
              onChange={e => { setAgreed(e.target.checked); setError(''); }}
            />
            <span>
              I acknowledge the <a href="#" className="inline-link">Terms of Service</a> and consent to the
              digital processing of my academic sanctuary data.
            </span>
          </label>

          <button
            type="submit"
            className={`auth-submit${loading ? ' loading' : ''}${!agreed ? ' disabled' : ''}`}
            disabled={loading || !agreed}
          >
            {loading
              ? <span className="spinner"></span>
              : <><span>Establish Access</span><ArrowRight size={16} /></>
            }
          </button>
        </form>

        <SocialButtons label="INSTITUTIONAL SSO" />

        <p className="switch-link">
          Already a member?{' '}
          <button className="inline-link bold" onClick={onLogin}>Authenticate here</button>
        </p>
      </div>

      <div className="auth-page-footer bottom">
        <p>© 2024 Atelier Digital. All rights reserved.</p>
        <div className="footer-policy">
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Support</a>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   ROOT CONTROLLER
   ============================================================ */
const Auth = () => {
  const [view, setView] = useState('login');

  if (view === 'forgot')   return <ForgotForm   onBack={() => setView('login')} />;
  if (view === 'register') return <RegisterForm onLogin={() => setView('login')} />;
  return <LoginForm onForgot={() => setView('forgot')} onRegister={() => setView('register')} />;
};

export default Auth;
