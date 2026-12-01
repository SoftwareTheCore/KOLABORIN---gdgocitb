import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import api from '../api';
import Logo from '../components/Logo';

const CAMPUS_PROOF = [
  { initials: 'MK', label: 'Mikail · STEI' },
  { initials: 'HM', label: 'HMIF ITB' },
  { initials: 'AR', label: 'Arkan · FTI' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [highlightInputs, setHighlightInputs] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLoginSubmit = async (e, customEmail, customPassword) => {
    if (e) e.preventDefault();
    setError('');
    setSubmitting(true);

    const loginEmail = customEmail || email;
    const loginPassword = customPassword || password;

    try {
      const res = await api.post('/auth/login', {
        email: loginEmail,
        password: loginPassword,
      });
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Gagal masuk. Periksa kembali email dan kata sandi Anda.');
    } finally {
      setSubmitting(false);
    }
  };

  const applyPersona = (personaEmail, personaPassword) => {
    setEmail(personaEmail);
    setPassword(personaPassword);
    setHighlightInputs(true);
    setTimeout(() => {
      setHighlightInputs(false);
    }, 700);
  };

  return (
    <div className="login-custom-container">
      <style>{css}</style>

      <main className="lc-shell">
        <div className="lc-card">
          {/* Left Brand Panel (SignIn6 split pattern) */}
          <div className="lc-brand-panel">
            <Link to="/" className="lc-panel-logo-wrap" aria-label="KOLABORIN">
              <Logo height={40} variant="horizontal" />
            </Link>

            <h2 className="lc-panel-headline">
              Temukan teman belajar dan ruang kampus
            </h2>

            <div className="lc-panel-proof">
              <div className="lc-proof-avatars" aria-hidden="true">
                {CAMPUS_PROOF.map((item) => (
                  <span key={item.initials} className="lc-proof-avatar" title={item.label}>
                    {item.initials}
                  </span>
                ))}
              </div>
              <span className="lc-proof-text">
                Untuk mahasiswa dan organisasi kampus
              </span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lc-form-panel">
            <Link to="/" className="lc-mobile-logo" aria-label="KOLABORIN">
              <Logo height={40} variant="horizontal" />
            </Link>

            <div className="lc-form-header">
              <h1 className="lc-card-title">Masuk ke KOLABORIN</h1>
              <p className="lc-card-desc">
                Gunakan email kampus untuk mengakses Campus Radar, Open Party, dan event.
              </p>
            </div>

            {error && (
              <div className="lc-error-banner">
                <span className="material-symbols-outlined" aria-hidden="true">error</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="lc-form">
              <div className="lc-form-field">
                <label className="lc-label" htmlFor="campus-identity">Email kampus</label>
                <div className="lc-input-wrapper">
                  <span className="material-symbols-outlined lc-input-icon" aria-hidden="true">mail</span>
                  <input
                    id="campus-identity"
                    className={`lc-input ${highlightInputs ? 'lc-input-highlight' : ''}`}
                    type="text"
                    required
                    placeholder="nama@kampus.ac.id"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="lc-form-field">
                <div className="lc-label-row">
                  <label className="lc-label" htmlFor="campus-password">Kata sandi</label>
                </div>
                <div className="lc-input-wrapper">
                  <span className="material-symbols-outlined lc-input-icon" aria-hidden="true">lock</span>
                  <input
                    id="campus-password"
                    className={`lc-input lc-password-input ${highlightInputs ? 'lc-input-highlight' : ''}`}
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Masukkan kata sandi"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    aria-label="Tampilkan atau sembunyikan sandi"
                    className="lc-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`lc-submit-btn ${submitting ? 'lc-submit-submitting' : ''}`}
              >
                {submitting ? (
                  <>
                    <span className="material-symbols-outlined lc-spin" aria-hidden="true">sync</span>
                    <span>Memeriksa akun...</span>
                  </>
                ) : (
                  <>
                    <span>Masuk ke Workspace</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            <div className="lc-divider">
              <span className="lc-divider-line" />
              <span className="lc-divider-text">akun demo 1-klik</span>
              <span className="lc-divider-line" />
            </div>

            <div className="lc-persona-list">
              <button
                type="button"
                className="lc-persona-item"
                onClick={() => applyPersona('mikail@kolaborin.test', 'Password123!')}
              >
                <div className="lc-persona-left">
                  <div className="lc-persona-avatar">MK</div>
                  <div className="lc-persona-info">
                    <span className="lc-persona-name">Mikail (Mahasiswa)</span>
                    <span className="lc-persona-role">STEI · mikail@kolaborin.test</span>
                  </div>
                </div>
                <span className="material-symbols-outlined lc-persona-arrow" aria-hidden="true">login</span>
              </button>

              <button
                type="button"
                className="lc-persona-item"
                onClick={() => applyPersona('hima@kolaborin.test', 'Password123!')}
              >
                <div className="lc-persona-left">
                  <div className="lc-persona-avatar">HM</div>
                  <div className="lc-persona-info">
                    <span className="lc-persona-name">HMIF ITB (Organisasi)</span>
                    <span className="lc-persona-role">Organisasi · hima@kolaborin.test</span>
                  </div>
                </div>
                <span className="material-symbols-outlined lc-persona-arrow" aria-hidden="true">login</span>
              </button>

              <button
                type="button"
                className="lc-persona-item"
                onClick={() => applyPersona('admin@kolaborin.test', 'Password123!')}
              >
                <div className="lc-persona-left">
                  <div className="lc-persona-avatar">AD</div>
                  <div className="lc-persona-info">
                    <span className="lc-persona-name">Admin KOLABORIN</span>
                    <span className="lc-persona-role">Administrator · admin@kolaborin.test</span>
                  </div>
                </div>
                <span className="material-symbols-outlined lc-persona-arrow" aria-hidden="true">login</span>
              </button>
            </div>

            <p className="lc-footer-prompt">
              Belum punya akun?{' '}
              <Link to="/register" className="lc-register-link">
                Daftar Akun
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

const css = `
.login-custom-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background-color: #f5f7fa;
  color: #111827;
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  font-size: 14px;
  line-height: 22px;
  -webkit-font-smoothing: antialiased;
}
.login-custom-container * {
  box-sizing: border-box;
}
.login-custom-container .material-symbols-outlined {
  font-size: 18px;
  font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 20;
}

.lc-shell {
  width: 100%;
  max-width: 880px;
}

.lc-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px solid rgba(17, 24, 39, 0.08);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}
@media (min-width: 768px) {
  .lc-card {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  }
}

/* Left Brand Panel */
.lc-brand-panel {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  padding: 40px;
  background: linear-gradient(180deg, #08254d 0%, #0d3266 100%);
  color: #ffffff;
}
@media (min-width: 768px) {
  .lc-brand-panel {
    display: flex;
  }
}
.lc-panel-logo-wrap {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  padding: 8px 14px;
  border-radius: 10px;
  background-color: #ffffff;
  text-decoration: none;
}
.lc-panel-headline {
  margin: auto 0 0;
  max-width: 16ch;
  font-size: 26px;
  line-height: 1.15;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: #ffffff;
}
.lc-panel-proof {
  margin-top: 32px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.lc-proof-avatars {
  display: flex;
}
.lc-proof-avatar {
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #08254d;
  border: 2px solid #08254d;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  margin-left: -8px;
}
.lc-proof-avatar:first-child {
  margin-left: 0;
}
.lc-proof-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
}

/* Right Form Panel */
.lc-form-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
  padding: 32px;
  min-width: 0;
}
.lc-mobile-logo {
  display: inline-flex;
  width: fit-content;
  text-decoration: none;
}
@media (min-width: 768px) {
  .lc-mobile-logo {
    display: none;
  }
}
.lc-form-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.lc-card-title {
  margin: 0;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: #111827;
}
.lc-card-desc {
  margin: 0;
  font-size: 13px;
  color: #4b5565;
  line-height: 20px;
}

.lc-error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  background-color: #fef2f2;
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.16);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
}

.lc-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.lc-form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.lc-label {
  font-size: 13px;
  font-weight: 500;
  color: #111827;
}
.lc-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.lc-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}
.lc-input-icon {
  position: absolute;
  left: 12px;
  color: #6b7487;
  pointer-events: none;
}
.lc-input {
  width: 100%;
  height: 40px;
  padding: 0 12px 0 38px;
  border-radius: 8px;
  background-color: #f5f7fa;
  border: 1px solid rgba(17, 24, 39, 0.09);
  color: #111827;
  font-size: 14px;
  font-family: inherit;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lc-input:focus {
  outline: none;
  background-color: #ffffff;
  border-color: #0068bd;
  box-shadow: 0 0 0 3px rgba(0, 104, 189, 0.14);
}
.lc-password-input {
  padding-right: 48px;
}
.lc-input-highlight {
  background-color: #eef4fb !important;
  border-color: #0068bd !important;
}
.lc-eye-btn {
  position: absolute;
  right: 10px;
  background: transparent;
  border: none;
  color: #6b7487;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}
.lc-eye-btn:hover {
  color: #111827;
}

.lc-submit-btn {
  width: 100%;
  margin-top: 4px;
  height: 40px;
  border-radius: 8px;
  background-color: #08254d;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lc-submit-btn:hover {
  background-color: #0d3266;
}
.lc-submit-btn:active {
  transform: scale(0.98);
}
.lc-submit-submitting {
  opacity: 0.8;
}
.lc-spin {
  animation: lc-spin-anim 1s linear infinite;
}
@keyframes lc-spin-anim {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.lc-divider {
  display: flex;
  align-items: center;
  gap: 12px;
}
.lc-divider-line {
  height: 1px;
  flex: 1;
  background-color: rgba(17, 24, 39, 0.08);
}
.lc-divider-text {
  font-size: 12px;
  color: #6b7487;
}

.lc-persona-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
  min-width: 0;
}
.lc-persona-item {
  width: 100%;
  min-width: 0;
  padding: 8px 12px;
  border-radius: 8px;
  background-color: #f5f7fa;
  border: 1px solid rgba(17, 24, 39, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lc-persona-item:hover {
  background-color: #eef4fb;
  border-color: #0068bd;
}
.lc-persona-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.lc-persona-avatar {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background-color: #ffffff;
  border: 1px solid rgba(17, 24, 39, 0.08);
  color: #08254d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  flex-shrink: 0;
}
.lc-persona-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.lc-persona-name {
  font-size: 13px;
  font-weight: 500;
  color: #111827;
}
.lc-persona-role {
  font-size: 12px;
  color: #6b7487;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (max-width: 480px) {
  .lc-persona-left,
  .lc-persona-info {
    flex: 1;
  }
  .lc-persona-role {
    white-space: normal;
    overflow-wrap: anywhere;
  }
}
.lc-persona-arrow {
  color: #6b7487;
  transition: color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lc-persona-item:hover .lc-persona-arrow {
  color: #0068bd;
}

.lc-footer-prompt {
  margin: 0;
  text-align: center;
  font-size: 13px;
  color: #4b5565;
}
.lc-register-link {
  font-weight: 500;
  color: #08254d;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.lc-register-link:hover {
  color: #0068bd;
}
`;
