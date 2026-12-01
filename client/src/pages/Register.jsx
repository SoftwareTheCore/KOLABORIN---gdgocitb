import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import api from '../api';
import Logo from '../components/Logo';

const FACULTY_PROGRAMS = {
  STEI: {
    label: 'STEI (Sekolah Teknik Elektro dan Informatika)',
    programs: [
      { value: 'IF', label: 'Informatika (IF)' },
      { value: 'STI', label: 'Sistem dan Teknologi Informasi (STI)' },
      { value: 'EL', label: 'Teknik Elektro (EL)' },
      { value: 'EP', label: 'Teknik Tenaga Listrik (EP)' },
      { value: 'ET', label: 'Teknik Telekomunikasi (ET)' },
      { value: 'EB', label: 'Teknik Biomedis (EB)' },
    ],
  },
  FTI: {
    label: 'FTI (Fakultas Teknologi Industri)',
    programs: [
      { value: 'TK', label: 'Teknik Kimia (TK)' },
      { value: 'TF', label: 'Teknik Fisika (TF)' },
      { value: 'TI', label: 'Teknik Industri (TI)' },
      { value: 'MR', label: 'Manajemen Rekayasa (MR)' },
      { value: 'TBK', label: 'Teknik Bioenergi dan Kemurgi (TBK)' },
    ],
  },
  SBM: {
    label: 'SBM (Sekolah Bisnis dan Manajemen)',
    programs: [
      { value: 'MB', label: 'Manajemen (MB)' },
      { value: 'MK', label: 'Kewirausahaan (MK)' },
    ],
  },
  FSRD: {
    label: 'FSRD (Fakultas Seni Rupa dan Desain)',
    programs: [
      { value: 'SR', label: 'Seni Rupa (SR)' },
      { value: 'KR', label: 'Kriya (KR)' },
      { value: 'DI', label: 'Desain Interior (DI)' },
      { value: 'DKV', label: 'Desain Komunikasi Visual (DKV)' },
      { value: 'DP', label: 'Desain Produk (DP)' },
    ],
  },
  FITB: {
    label: 'FITB (Fakultas Ilmu dan Teknologi Kebumian)',
    programs: [
      { value: 'MG', label: 'Meteorologi (MG)' },
      { value: 'OS', label: 'Oseanografi (OS)' },
      { value: 'GL', label: 'Teknik Geologi (GL)' },
      { value: 'GD', label: 'Teknik Geodesi dan Geomatika (GD)' },
    ],
  },
  FMIPA: {
    label: 'FMIPA (Fakultas Matematika dan Ilmu Pengetahuan Alam)',
    programs: [
      { value: 'MA', label: 'Matematika (MA)' },
      { value: 'FI', label: 'Fisika (FI)' },
      { value: 'KI', label: 'Kimia (KI)' },
      { value: 'AS', label: 'Astronomi (AS)' },
    ],
  },
  FTMD: {
    label: 'FTMD (Fakultas Teknik Mesin dan Dirgantara)',
    programs: [
      { value: 'MS', label: 'Teknik Mesin (MS)' },
      { value: 'AE', label: 'Teknik Dirgantara (AE)' },
      { value: 'MT', label: 'Teknik Material (MT)' },
    ],
  },
  FTSL: {
    label: 'FTSL (Fakultas Teknik Sipil dan Lingkungan)',
    programs: [
      { value: 'SI', label: 'Teknik Sipil (SI)' },
      { value: 'TL', label: 'Teknik Lingkungan (TL)' },
      { value: 'KL', label: 'Teknik Kelautan (KL)' },
      { value: 'RIL', label: 'Rekayasa Infrastruktur Lingkungan (RIL)' },
      { value: 'TPSDA', label: 'Teknik dan Pengelolaan Sumber Daya Air (TPSDA)' },
    ],
  },
  SAPPK: {
    label: 'SAPPK (Sekolah Arsitektur, Perencanaan, dan Pengembangan Kebijakan)',
    programs: [
      { value: 'AR', label: 'Arsitektur (AR)' },
      { value: 'PWK', label: 'Perencanaan Wilayah dan Kota (PWK)' },
    ],
  },
  SITH: {
    label: 'SITH (Sekolah Ilmu dan Teknologi Hayati)',
    programs: [
      { value: 'BI', label: 'Biologi (BI)' },
      { value: 'MI', label: 'Mikrobiologi (MI)' },
      { value: 'RB', label: 'Rekayasa Hayati (RB)' },
      { value: 'RP', label: 'Rekayasa Pertanian (RP)' },
      { value: 'RH', label: 'Rekayasa Kehutanan (RH)' },
    ],
  },
  SF: {
    label: 'SF (Sekolah Farmasi)',
    programs: [
      { value: 'STF', label: 'Sains dan Teknologi Farmasi (STF)' },
      { value: 'FKK', label: 'Farmasi Klinik dan Komunitas (FKK)' },
    ],
  },
  FTTM: {
    label: 'FTTM (Fakultas Teknik Pertambangan dan Perminyakan)',
    programs: [
      { value: 'TA', label: 'Teknik Pertambangan (TA)' },
      { value: 'TM', label: 'Teknik Perminyakan (TM)' },
      { value: 'TG', label: 'Teknik Geofisika (TG)' },
      { value: 'MG', label: 'Teknik Metalurgi (MG)' },
      { value: 'GT', label: 'Teknik Geotermal (GT)' },
    ],
  },
  OTHER: {
    label: 'Kampus / fakultas lain (isi manual)',
    programs: [],
  },
};

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialEmail = searchParams.get('email') || '';
  const initialRole = searchParams.get('role') === 'organization' ? 'organization' : 'student';

  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [faculty, setFaculty] = useState('STEI');
  const [major, setMajor] = useState(FACULTY_PROGRAMS.STEI.programs[0].value);
  const [otherFaculty, setOtherFaculty] = useState('');
  const [otherMajor, setOtherMajor] = useState('');
  const [role, setRole] = useState(initialRole);
  const [organizationName, setOrganizationName] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const isOtherFaculty = faculty === 'OTHER';
  const facultyPrograms = FACULTY_PROGRAMS[faculty].programs;

  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  };

  const strength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Kata sandi harus minimal 8 karakter.');
      return;
    }

    if (!agreeTerms) {
      setError('Anda harus menyetujui ketentuan komunitas akademik.');
      return;
    }

    setSubmitting(true);
    try {
      if (role === 'organization' && !organizationName.trim()) {
        setError('Nama organisasi wajib diisi.');
        setSubmitting(false);
        return;
      }
      const res = await api.post('/auth/register', {
        name,
        email,
        password,
        faculty: isOtherFaculty ? otherFaculty.trim() : faculty,
        major: isOtherFaculty ? otherMajor.trim() : major,
        role,
        organizationName,
      });
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Pendaftaran gagal. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="register-custom-container">
      <style>{css}</style>

      <main className="rc-shell">
        <div className="rc-card">
          {/* Left Brand Panel (SignIn6 split pattern) */}
          <div className="rc-brand-panel">
            <Link to="/" className="rc-panel-logo-wrap" aria-label="KOLABORIN">
              <Logo height={40} variant="horizontal" />
            </Link>

            <h2 className="rc-panel-headline">
              Mulai kolaborasi lintas fakultas di kampus
            </h2>

            <div className="rc-panel-proof">
              <div className="rc-proof-avatars" aria-hidden="true">
                <span className="rc-proof-avatar">MK</span>
                <span className="rc-proof-avatar">HM</span>
                <span className="rc-proof-avatar">AR</span>
              </div>
              <span className="rc-proof-text">
                Untuk mahasiswa dan organisasi kampus
              </span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="rc-form-panel">
            <Link to="/" className="rc-mobile-logo" aria-label="KOLABORIN">
              <Logo height={40} variant="horizontal" />
            </Link>

            <div className="rc-form-header">
              <h1 className="rc-card-title">
                {role === 'organization' ? 'Daftar Akun Organisasi' : 'Daftar Akun Mahasiswa'}
              </h1>
              <p className="rc-card-desc">
                {role === 'organization'
                  ? 'Daftarkan organisasi kampus Anda untuk proses verifikasi.'
                  : 'Buat profil kolaborasi akademik dan temukan teman belajar.'}
              </p>
            </div>

            {error && (
              <div className="rc-error-banner">
                <span className="material-symbols-outlined" aria-hidden="true">error</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="rc-form">
                {/* Full Name */}
                <div className="rc-form-field">
                  <label className="rc-label" htmlFor="name">Nama Lengkap</label>
                  <div className="rc-input-wrapper">
                    <span className="material-symbols-outlined rc-input-icon">person</span>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g. Farrel Arkan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rc-input"
                    />
                  </div>
                </div>

                {/* Email Kampus */}
                <div className="rc-form-field">
                  <label className="rc-label" htmlFor="email">
                    <span>Email Kampus Resmi</span>
                    <span className="rc-label-hint">Gunakan email dari kampus Anda</span>
                  </label>
                  <div className="rc-input-wrapper">
                    <span className="material-symbols-outlined rc-input-icon">badge</span>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="nama@kampus.ac.id"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="rc-input"
                    />
                  </div>
                </div>

                {/* Fakultas & Program Studi */}
                <div className="rc-form-grid-2">
                  <div className="rc-form-field">
                    <label className="rc-label" htmlFor="faculty">Fakultas / Sekolah</label>
                    <div className="rc-select-wrapper">
                      <select
                        id="faculty"
                        value={faculty}
                        onChange={(e) => {
                          const nextFaculty = e.target.value;
                          setFaculty(nextFaculty);
                          setMajor(FACULTY_PROGRAMS[nextFaculty].programs[0]?.value || '');
                        }}
                        className="rc-select"
                      >
                        {Object.entries(FACULTY_PROGRAMS).map(([code, details]) => (
                          <option key={code} value={code}>{details.label}</option>
                        ))}
                      </select>
                      <span className="material-symbols-outlined rc-select-arrow">expand_more</span>
                    </div>
                  </div>

                  <div className="rc-form-field">
                    <label className="rc-label" htmlFor="major">Program Studi</label>
                    {isOtherFaculty ? (
                      <input
                        id="major"
                        type="text"
                        required
                        placeholder="Nama program studi"
                        value={otherMajor}
                        onChange={(e) => setOtherMajor(e.target.value)}
                        className="rc-input rc-input-plain"
                      />
                    ) : (
                      <div className="rc-select-wrapper">
                        <select
                          id="major"
                          value={major}
                          onChange={(e) => setMajor(e.target.value)}
                          className="rc-select"
                        >
                          {facultyPrograms.map((program) => (
                            <option key={program.value} value={program.value}>{program.label}</option>
                          ))}
                        </select>
                        <span className="material-symbols-outlined rc-select-arrow">expand_more</span>
                      </div>
                    )}
                  </div>
                </div>

                {isOtherFaculty && (
                  <div className="rc-form-field">
                    <label className="rc-label" htmlFor="otherFaculty">Kampus / Fakultas</label>
                    <input
                      id="otherFaculty"
                      type="text"
                      required
                      placeholder="Nama kampus dan fakultas"
                      value={otherFaculty}
                      onChange={(e) => setOtherFaculty(e.target.value)}
                      className="rc-input rc-input-plain"
                    />
                  </div>
                )}

                {/* Account Type */}
                <div className="rc-form-field">
                  <label className="rc-label" htmlFor="role">Tipe Akun</label>
                  <div className="rc-select-wrapper">
                    <select
                      id="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="rc-select"
                    >
                      <option value="student">Mahasiswa</option>
                      <option value="organization">Organisasi / Lembaga Kampus</option>
                    </select>
                    <span className="material-symbols-outlined rc-select-arrow">expand_more</span>
                  </div>
                </div>

                {role === 'organization' && (
                  <div className="rc-form-field">
                    <label className="rc-label" htmlFor="organizationName">Nama Organisasi</label>
                    <div className="rc-input-wrapper">
                      <span className="material-symbols-outlined rc-input-icon">groups</span>
                      <input
                        id="organizationName"
                        type="text"
                        required
                        placeholder="e.g. HMIF ITB"
                        value={organizationName}
                        onChange={(e) => setOrganizationName(e.target.value)}
                        className="rc-input"
                      />
                    </div>
                  </div>
                )}

                {/* Password with Eye & Strength Meter */}
                <div className="rc-form-field">
                  <div className="rc-label-row">
                    <label className="rc-label" htmlFor="password">Kata Sandi Baru</label>
                    <span className="rc-label-hint">Minimal 8 karakter</span>
                  </div>
                  <div className="rc-input-wrapper">
                    <span className="material-symbols-outlined rc-input-icon">lock</span>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      placeholder="Kombinasi huruf, angka, &amp; simbol"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="rc-input rc-password-input"
                    />
                    <button
                      type="button"
                      aria-label="Tampilkan atau sembunyikan sandi"
                      className="rc-eye-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  <div className="rc-strength-wrap">
                    <div className="rc-strength-bars">
                      <div className={`rc-strength-bar ${strength >= 1 ? 'bar-active' : ''}`}></div>
                      <div className={`rc-strength-bar ${strength >= 2 ? 'bar-active' : ''}`}></div>
                      <div className={`rc-strength-bar ${strength >= 3 ? 'bar-active' : ''}`}></div>
                      <div className={`rc-strength-bar ${strength >= 4 ? 'bar-active' : ''}`}></div>
                    </div>
                    <div className="rc-strength-text">
                      <span>Kekuatan: {strength >= 3 ? 'Kuat & Aman' : strength >= 2 ? 'Sedang' : 'Lemah'}</span>
                      <span>Kombinasi huruf besar, angka, &amp; simbol</span>
                    </div>
                  </div>
                </div>

                {/* Terms Agreement */}
                <div className="rc-terms-row">
                  <input
                    type="checkbox"
                    id="termsCheck"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="rc-checkbox"
                  />
                  <label htmlFor="termsCheck" className="rc-terms-label">
                    Saya menyetujui Ketentuan Komunitas Akademik dan Kode Etik Kolaborasi Mahasiswa, serta bersedia menjaga integritas akademik dalam setiap proyek bersama.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`rc-submit-btn ${submitting ? 'rc-submit-submitting' : ''}`}
                >
                  {submitting ? (
                    <>
                      <span className="material-symbols-outlined rc-spin" aria-hidden="true">sync</span>
                      <span>Membuat Akun...</span>
                    </>
                  ) : (
                    <>
                      <span>Buat Akun KOLABORIN</span>
                      <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                    </>
                  )}
                </button>
              </form>

              <p className="rc-footer-prompt">
                Sudah punya akun?{' '}
                <Link to="/login" className="rc-login-link">
                  Masuk
                </Link>
              </p>
          </div>
        </div>
      </main>
    </div>
  );
}

const css = `
.register-custom-container {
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
.register-custom-container * {
  box-sizing: border-box;
}
.register-custom-container .material-symbols-outlined {
  font-size: 18px;
  font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 20;
}

.rc-shell {
  width: 100%;
  max-width: 960px;
}

.rc-card {
  display: grid;
  grid-template-columns: 1fr;
  width: 100%;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  border: 1px solid rgba(17, 24, 39, 0.08);
}
@media (min-width: 768px) {
  .rc-card {
    grid-template-columns: 0.85fr 1.15fr;
  }
}

/* Left Brand Panel */
.rc-brand-panel {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  padding: 40px;
  background: linear-gradient(180deg, #08254d 0%, #0d3266 100%);
  color: #ffffff;
}
@media (min-width: 768px) {
  .rc-brand-panel {
    display: flex;
  }
}
.rc-panel-logo-wrap {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  padding: 8px 14px;
  border-radius: 10px;
  background-color: #ffffff;
  text-decoration: none;
}
.rc-panel-headline {
  margin: auto 0 0;
  max-width: 16ch;
  font-size: 26px;
  line-height: 1.15;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: #ffffff;
}
.rc-panel-proof {
  margin-top: 32px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.rc-proof-avatars {
  display: flex;
}
.rc-proof-avatar {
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
.rc-proof-avatar:first-child {
  margin-left: 0;
}
.rc-proof-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
}

/* Right Form Panel */
.rc-form-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
  padding: 32px;
}
.rc-mobile-logo {
  display: inline-flex;
  width: fit-content;
  text-decoration: none;
}
@media (min-width: 768px) {
  .rc-mobile-logo {
    display: none;
  }
}
.rc-form-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.rc-card-title {
  margin: 0;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: #111827;
}
.rc-card-desc {
  margin: 0;
  font-size: 13px;
  color: #4b5565;
  line-height: 20px;
}

.rc-error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background-color: #fef2f2;
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.16);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
}

.rc-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.rc-form-grid-2 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
@media (min-width: 600px) {
  .rc-form-grid-2 { grid-template-columns: 1fr 1fr; }
}

.rc-form-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.rc-label {
  font-size: 13px;
  font-weight: 500;
  color: #111827;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.rc-label-hint {
  font-size: 12px;
  color: #6b7487;
  font-weight: 400;
}
.rc-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.rc-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}
.rc-input-icon {
  position: absolute;
  left: 12px;
  color: #6b7487;
  pointer-events: none;
}
.rc-input {
  width: 100%;
  height: 44px;
  padding: 0 12px 0 40px;
  border-radius: 8px;
  background-color: #f5f7fa;
  border: 1px solid rgba(17, 24, 39, 0.09);
  color: #111827;
  font-size: 14px;
  font-family: inherit;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.rc-input-plain {
  padding-left: 12px;
}
.rc-password-input {
  padding-right: 48px;
}
.rc-input:focus {
  outline: none;
  background-color: #ffffff;
  border-color: #0068bd;
  box-shadow: 0 0 0 3px rgba(0, 104, 189, 0.14);
}

.rc-select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}
.rc-select {
  width: 100%;
  height: 44px;
  padding: 0 32px 0 12px;
  border-radius: 8px;
  background-color: #f5f7fa;
  border: 1px solid rgba(17, 24, 39, 0.09);
  color: #111827;
  font-size: 14px;
  font-family: inherit;
  appearance: none;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.rc-select:focus {
  outline: none;
  background-color: #ffffff;
  border-color: #0068bd;
  box-shadow: 0 0 0 3px rgba(0, 104, 189, 0.14);
}
.rc-select-arrow {
  position: absolute;
  right: 10px;
  color: #6b7487;
  pointer-events: none;
}

.rc-eye-btn {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  color: #6b7487;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}
.rc-eye-btn:hover {
  color: #111827;
}

.rc-strength-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 4px;
}
.rc-strength-bars {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  height: 4px;
}
.rc-strength-bar {
  background-color: #e4e8f0;
  border-radius: 9999px;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.bar-active {
  background-color: #16a34a;
}
.rc-strength-text {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: #4b5565;
}

.rc-terms-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 4px;
}
.rc-checkbox {
  width: 16px;
  height: 16px;
  margin-top: 3px;
  accent-color: #0068bd;
  cursor: pointer;
  flex-shrink: 0;
}
.rc-terms-label {
  font-size: 13px;
  color: #4b5565;
  line-height: 20px;
  cursor: pointer;
}

.rc-submit-btn {
  width: 100%;
  margin-top: 4px;
  height: 44px;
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
.rc-submit-btn:hover {
  background-color: #0d3266;
}
.rc-submit-btn:active {
  transform: scale(0.98);
}
.rc-submit-submitting {
  opacity: 0.8;
}
.rc-spin {
  animation: rc-spin-anim 1s linear infinite;
}
@keyframes rc-spin-anim {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.rc-footer-prompt {
  margin: 0;
  text-align: center;
  font-size: 13px;
  color: #4b5565;
}
.rc-login-link {
  font-weight: 500;
  color: #08254d;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.rc-login-link:hover {
  color: #0068bd;
}
`;
