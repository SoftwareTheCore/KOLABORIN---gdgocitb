import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

export default function Landing() {
  const navigate = useNavigate();
  const [filterSpot, setFilterSpot] = useState('Semua Spot');
  const [emailInput, setEmailInput] = useState('');
  const [activeSection, setActiveSection] = useState(
    () => window.location.hash.slice(1) || 'landing-home'
  );

  useEffect(() => {
    const updateActiveSection = () => {
      setActiveSection(window.location.hash.slice(1) || 'landing-home');
    };
    window.addEventListener('hashchange', updateActiveSection);
    return () => window.removeEventListener('hashchange', updateActiveSection);
  }, []);

  const navClass = (section) => (
    `st-nav-item${activeSection === section ? ' st-nav-active' : ''}`
  );

  const spots = [
    {
      id: 1,
      name: 'Central Library ITB',
      sub: 'Gedung Perpustakaan Pusat',
      tag: 'Area tenang',
      tagIcon: 'volume_off',
      capacity: '40 kursi',
      facilities: 'Stopkontak meja',
      condition: 'Tenang',
      wifi: 'Wi-Fi kampus',
      category: 'Silent Area',
    },
    {
      id: 2,
      name: 'Labtek V Discussion Room',
      sub: 'Labtek V STEI Lt. 2',
      tag: 'Diskusi kelompok',
      tagIcon: 'groups',
      capacity: '12 kursi',
      facilities: 'Whiteboard & daya',
      condition: 'Ruang diskusi',
      wifi: 'Wi-Fi kampus',
      category: 'Co-Working',
    },
    {
      id: 3,
      name: 'Kantin Borju (Boromeus)',
      sub: 'Area Kantin Borju',
      tag: 'Tempat santai',
      tagIcon: 'restaurant',
      capacity: '24 kursi',
      facilities: 'Colokan terbatas',
      condition: 'Makanan tersedia',
      wifi: 'Wi-Fi publik',
      category: 'Outdoor Cafe',
    },
    {
      id: 4,
      name: 'Taman Cinta Labtek VIII',
      sub: 'Taman Labtek VIII',
      tag: 'Ruang terbuka',
      tagIcon: 'park',
      capacity: '20 kursi',
      facilities: 'Area terbuka',
      condition: 'Udara terbuka',
      wifi: 'Wi-Fi terbatas',
      category: 'Co-Working',
    },
  ];

  const filteredSpots =
    filterSpot === 'Semua Spot'
      ? spots
      : spots.filter((s) => s.category === filterSpot);

  const handleStartEmail = (e) => {
    e.preventDefault();
    navigate(`/register?email=${encodeURIComponent(emailInput)}`);
  };

  return (
    <div className="stitch-landing-wrapper">
      <style>{css}</style>

      <header className="st-header">
        <div className="st-header-inner">
          <div className="st-header-left">
            <Link to="/" className="st-brand" aria-label="KOLABORIN">
              <Logo height={40} variant="horizontal" />
            </Link>

            <nav className="st-nav" aria-label="Navigasi utama">
              <a
                href="#landing-home"
                className={navClass('landing-home')}
                aria-current={activeSection === 'landing-home' ? 'location' : undefined}
              >
                Home
              </a>
              <a
                href="#campus-radar"
                className={navClass('campus-radar')}
                aria-current={activeSection === 'campus-radar' ? 'location' : undefined}
              >
                Campus Radar
              </a>
              <a
                href="#feature-open-party"
                className={navClass('feature-open-party')}
                aria-current={activeSection === 'feature-open-party' ? 'location' : undefined}
              >
                Open Party
              </a>
              <a
                href="#feature-chat-hub"
                className={navClass('feature-chat-hub')}
                aria-current={activeSection === 'feature-chat-hub' ? 'location' : undefined}
              >
                Chat Hub
              </a>
              <a
                href="#feature-events"
                className={navClass('feature-events')}
                aria-current={activeSection === 'feature-events' ? 'location' : undefined}
              >
                Events
              </a>
            </nav>
          </div>

          <div className="st-header-right">
            <div className="st-header-auth-buttons">
              <Link to="/login" className="st-btn-ghost">Masuk</Link>
              <Link to="/register" className="st-btn-primary">Daftar Akun</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="st-main">
        <section className="st-hero-section" id="landing-home">
          <div className="st-container">
            <div className="st-hero-grid">
              <div className="st-hero-copy">
                <span className="st-eyebrow-label">Platform kolaborasi kampus ITB</span>

                <h1 className="st-hero-title">
                  Temukan teman belajar dan ruang kampus dalam satu tempat
                </h1>

                <p className="st-hero-subtitle">
                  Cek fasilitas tempat di Campus Radar, bentuk kelompok belajar lewat Open Party, diskusikan mata kuliah di Chat Hub, dan kelola tiket event kampus.
                </p>

                <div className="st-hero-actions">
                  <Link to="/login" className="st-cta-primary">
                    <span>Mulai Jelajah Kampus</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </Link>
                  <Link to="/organization-profile" className="st-cta-secondary">
                    <span className="material-symbols-outlined" aria-hidden="true">domain_verification</span>
                    <span>Pelajari Fitur Organisasi</span>
                  </Link>
                </div>

                <p className="st-campus-note">
                  Daftar dengan email kampus Anda, lalu pilih fakultas dan program studi atau isi informasi kampus secara manual.
                </p>
              </div>

              <div className="st-hero-preview">
                <div className="st-preview-card">
                  <div className="st-preview-topbar">
                    <span className="st-preview-tag">Campus Radar · Contoh lokasi</span>
                    <span className="st-preview-meta">6.8915° S, 107.6107° E</span>
                  </div>

                  <div className="st-map-preview-canvas">
                    <svg viewBox="0 0 500 240" preserveAspectRatio="none" className="st-map-svg" aria-hidden="true">
                      <defs>
                        <pattern id="radarGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(17,24,39,0.05)" strokeWidth="1" />
                        </pattern>
                      </defs>
                      <rect width="500" height="240" fill="url(#radarGrid)" />
                      <g stroke="rgba(8,37,77,0.10)" strokeLinecap="round" fill="none">
                        <path d="M-20 48 L520 218" strokeWidth="28" />
                        <path d="M490 -10 L140 250" strokeWidth="22" />
                      </g>
                      <g stroke="#0068bd" strokeLinecap="round" fill="none" opacity="0.45">
                        <path d="M64 162 L396 74" strokeWidth="2.5" strokeDasharray="5 5" />
                        <path d="M258 142 L488 228" strokeWidth="2" />
                      </g>
                    </svg>

                    <button type="button" className="st-floating-beacon beacon-1" onClick={() => navigate('/login')}>
                      <span className="st-beacon-dot st-dot-navy" />
                      <div className="st-beacon-info">
                        <span className="st-beacon-title">Perpustakaan Pusat</span>
                        <span className="st-beacon-sub">Area baca · 40 kursi</span>
                      </div>
                    </button>

                    <button type="button" className="st-floating-beacon beacon-2" onClick={() => navigate('/login')}>
                      <span className="st-beacon-dot st-dot-cobalt" />
                      <div className="st-beacon-info">
                        <span className="st-beacon-title">Labtek V Discussion Room</span>
                        <span className="st-beacon-sub">Ruang diskusi · 12 kursi</span>
                      </div>
                    </button>
                  </div>

                  <div className="st-study-card">
                    <div className="st-study-left">
                      <div className="st-study-icon">
                        <span className="material-symbols-outlined" aria-hidden="true">groups</span>
                      </div>
                      <div className="st-study-info">
                        <div className="st-study-heading">
                          <span className="st-study-title">Open Party Study Group</span>
                          <span className="st-study-badge">Contoh sesi</span>
                        </div>
                        <div className="st-study-meta">
                          <span>Topik mata kuliah, jadwal, kapasitas, dan check-in QR</span>
                        </div>
                      </div>
                    </div>
                    <button type="button" onClick={() => navigate('/login')} className="st-study-join-btn">
                      <span>Lihat Sesi</span>
                      <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="st-metrics-section">
          <div className="st-container">
            <div className="st-metrics-grid">
              <div className="st-metric-item">
                <span className="st-metric-num">1 akun</span>
                <span className="st-metric-title">Untuk semua fitur</span>
                <span className="st-metric-sub">Study group, komunitas, dan event</span>
              </div>
              <div className="st-metric-item">
                <span className="st-metric-num">12</span>
                <span className="st-metric-title">Fakultas / sekolah ITB</span>
                <span className="st-metric-sub">Prodi menyesuaikan fakultas yang dipilih</span>
              </div>
              <div className="st-metric-item">
                <span className="st-metric-num">1–5</span>
                <span className="st-metric-title">Rating Campus Radar</span>
                <span className="st-metric-sub">Ulasan per tempat belajar</span>
              </div>
              <div className="st-metric-item">
                <span className="st-metric-num">QR</span>
                <span className="st-metric-title">Check-in kehadiran</span>
                <span className="st-metric-sub">Open Party dan tiket event</span>
              </div>
            </div>
          </div>
        </section>

        <section className="st-pillars-section">
          <div className="st-container">
            <div className="st-pillars-head">
              <div>
                <span className="st-pillar-kicker">Alur kerja kampus</span>
                <h2 className="st-pillar-heading">Kebutuhan belajar dan organisasi dalam satu alur</h2>
              </div>
              <p className="st-pillar-sub">
                Mulai dari mencari ruang belajar, membentuk kelompok studi, hingga mengelola kegiatan mahasiswa.
              </p>
            </div>

            <div className="st-pillars-grid">
              <Link to="/login" className="st-pillar-card">
                <div>
                  <div className="st-pillar-icon-box">
                    <span className="material-symbols-outlined" aria-hidden="true">radar</span>
                  </div>
                  <span className="st-pillar-tag">Info lokasi &amp; fasilitas</span>
                  <h3 className="st-pillar-title">Campus Radar &amp; Info Lokasi</h3>
                  <p className="st-pillar-desc">
                    Filter jenis spot, lalu lihat deskripsi, kapasitas tempat duduk, fasilitas Wi-Fi dan stopkontak, serta rating lokasi.
                  </p>
                </div>
                <div className="st-pillar-link">
                  <span>Lihat peta kampus</span>
                  <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
                </div>
              </Link>

              <Link to="/login" className="st-pillar-card" id="feature-open-party">
                <div>
                  <div className="st-pillar-icon-box">
                    <span className="material-symbols-outlined" aria-hidden="true">group_add</span>
                  </div>
                  <span className="st-pillar-tag">Sesi belajar terbuka</span>
                  <h3 className="st-pillar-title">Open Party Study Groups</h3>
                  <p className="st-pillar-desc">
                    Temukan sesi belajar berdasarkan mata kuliah dan waktu, cek kapasitas sebelum bergabung, lalu gunakan QR untuk check-in.
                  </p>
                </div>
                <div className="st-pillar-link">
                  <span>Jelajahi Open Party</span>
                  <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
                </div>
              </Link>

              <Link to="/login" className="st-pillar-card" id="feature-chat-hub">
                <div>
                  <div className="st-pillar-icon-box">
                    <span className="material-symbols-outlined" aria-hidden="true">forum</span>
                  </div>
                  <span className="st-pillar-tag">Komunitas terarah</span>
                  <h3 className="st-pillar-title">Chat Hub &amp; Komunitas</h3>
                  <p className="st-pillar-desc">
                    Bergabung ke komunitas kampus, diskusikan tugas di ruang obrolan, dan ikuti pengumuman dari pengelola.
                  </p>
                </div>
                <div className="st-pillar-link">
                  <span>Buka Chat Hub</span>
                  <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
                </div>
              </Link>

              <Link to="/login" className="st-pillar-card" id="feature-events">
                <div>
                  <div className="st-pillar-icon-box">
                    <span className="material-symbols-outlined" aria-hidden="true">confirmation_number</span>
                  </div>
                  <span className="st-pillar-tag">Tiket QR</span>
                  <h3 className="st-pillar-title">Event Kampus &amp; Tiket</h3>
                  <p className="st-pillar-desc">
                    Temukan seminar, workshop, atau kompetisi; daftar, pantau status pengajuan, lalu gunakan tiket QR saat check-in.
                  </p>
                </div>
                <div className="st-pillar-link">
                  <span>Cari event kampus</span>
                  <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="st-spots-section" id="campus-radar">
          <div className="st-container">
            <div className="st-spots-header">
              <div>
                <span className="st-feed-text">Contoh informasi Campus Radar</span>
                <h2 className="st-spots-heading">Pilih spot belajar yang sesuai</h2>
                <p className="st-spots-subtitle">
                  Ringkasan fasilitas yang membantu mahasiswa memilih tempat berdasarkan kapasitas, daya listrik, dan kondisi area.
                </p>
              </div>

              <div className="st-filter-group">
                {['Semua Spot', 'Silent Area', 'Co-Working', 'Outdoor Cafe'].map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setFilterSpot(cat)}
                    className={`st-filter-btn ${filterSpot === cat ? 'st-filter-active' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="st-spots-grid">
              {filteredSpots.map((spot) => (
                <div key={spot.id} className="st-spot-card">
                  <div className="st-spot-body">
                    <div className="st-spot-top">
                      <span className="st-occ-pill">{spot.category}</span>
                      <div className="st-spot-tag">
                        <span className="material-symbols-outlined" aria-hidden="true">{spot.tagIcon}</span>
                        <span>{spot.tag}</span>
                      </div>
                    </div>

                    <h3 className="st-spot-name">{spot.name}</h3>
                    <p className="st-spot-loc">{spot.sub}</p>

                    <div className="st-spot-matrix">
                      <div>
                        <b>{spot.capacity}</b>
                        <span>Kapasitas</span>
                      </div>
                      <div>
                        <b>{spot.facilities}</b>
                        <span>Fasilitas</span>
                      </div>
                      <div>
                        <b>{spot.condition}</b>
                        <span>Kondisi area</span>
                      </div>
                    </div>

                    <div className="st-spot-bottom">
                      <span className="st-wifi-badge">
                        <span className="material-symbols-outlined" aria-hidden="true">wifi</span>
                        {spot.wifi}
                      </span>
                      <button type="button" onClick={() => navigate('/login')} className="st-spot-action">
                        Detail meja →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="st-cta-section">
          <div className="st-container">
            <div className="st-cta-banner">
              <div className="st-cta-content">
                <span className="st-cta-kicker">Mulai dengan email kampus</span>
                <h2 className="st-cta-heading">Siap bergabung dengan ruang kolaborasi kampus</h2>
                <p className="st-cta-desc">
                  Jelajahi tempat belajar, komunitas kampus, dan tiket kegiatan dengan akun mahasiswa atau organisasi Anda.
                </p>

                <form onSubmit={handleStartEmail} className="st-cta-form">
                  <div className="st-cta-input-box">
                    <span className="material-symbols-outlined st-cta-icon" aria-hidden="true">mail</span>
                    <input
                      type="email"
                      required
                      placeholder="nama@kampus.ac.id"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="st-cta-input"
                    />
                  </div>
                  <button type="submit" className="st-cta-submit">
                    <span>Gabung Sekarang</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </button>
                </form>

                <p className="st-cta-legal">
                  Daftar dengan email kampus dan kata sandi · Fakultas lain dapat diisi manual
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="st-footer">
        <div className="st-container st-footer-inner">
          <div className="st-footer-left">
            <Logo height={36} variant="horizontal" />
            <span className="st-footer-sep">·</span>
            <span>Platform kolaborasi kampus</span>
          </div>

          <div className="st-footer-links">
            <span className="st-footer-link">Pedoman Komunitas</span>
            <span className="st-footer-link">Keamanan Kampus</span>
            <span className="st-footer-link">Privasi</span>
          </div>

          <div className="st-footer-right">© 2026 KOLABORIN</div>
        </div>
      </footer>
    </div>
  );
}

const css = `
.stitch-landing-wrapper {
  background-color: #f5f7fa;
  color: #111827;
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}
.stitch-landing-wrapper * {
  box-sizing: border-box;
}
.stitch-landing-wrapper .material-symbols-outlined {
  font-size: 18px;
  font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 20;
}

.st-container {
  width: min(1280px, 100% - 3rem);
  margin-inline: auto;
}

/* Header */
.st-header {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 68px;
  background-color: #ffffff;
  border-bottom: 1px solid rgba(17, 24, 39, 0.08);
  z-index: 100;
}
.st-header-inner {
  height: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.st-header-left {
  display: flex;
  align-items: center;
  gap: 2.5rem;
}
.st-brand {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}
.st-nav {
  display: none;
  align-items: center;
  gap: 1.5rem;
}
@media (min-width: 768px) {
  .st-nav { display: flex; }
}
.st-nav-item {
  color: #4b5565;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  padding: 22px 0;
  border-bottom: 2px solid transparent;
  transition: color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-nav-item:hover { color: #111827; }
.st-nav-active {
  color: #08254d;
  border-bottom-color: #0068bd;
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px;
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

.st-header-auth-buttons {
  display: flex;
  align-items: center;
  gap: 12px;
}
.st-btn-ghost {
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #4b5565;
  text-decoration: none;
  transition: color 150ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-btn-ghost:hover {
  color: #111827;
  background: #eceff4;
}
.st-btn-primary {
  height: 36px;
  padding: 0 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  background: #08254d;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-btn-primary:hover {
  background: #0d3266;
}
@media (max-width: 360px) {
  .st-header-inner { padding: 0 12px; }
  .st-header-auth-buttons { gap: 6px; }
  .st-btn-ghost { padding-inline: 8px; }
  .st-btn-primary { padding-inline: 10px; }
}

/* Main */
.st-main {
  padding-top: 68px;
}

/* Hero */
.st-hero-section {
  padding: 4rem 0 5rem;
}
.st-hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
}
@media (min-width: 1024px) {
  .st-hero-grid { grid-template-columns: 1fr 1fr; }
}

.st-eyebrow-label {
  display: inline-block;
  font-size: 13px;
  font-weight: 500;
  color: #0068bd;
}

.st-hero-title {
  margin: 12px 0 0;
  font-size: clamp(36px, 4.5vw, 52px);
  font-weight: 500;
  line-height: 1.06;
  letter-spacing: -0.025em;
  color: #08254d;
}
.st-hero-subtitle {
  margin: 20px 0 0;
  font-size: 18px;
  line-height: 28px;
  color: #4b5565;
  max-width: 34rem;
}
.st-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}
.st-cta-primary {
  height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px;
  border-radius: 8px;
  background-color: #08254d;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  border: none;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-cta-primary:hover {
  background-color: #0d3266;
}
.st-cta-primary:active {
  transform: scale(0.98);
}
.st-cta-secondary {
  height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px;
  border-radius: 8px;
  background-color: #ffffff;
  color: #111827;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  border: 1px solid rgba(17, 24, 39, 0.12);
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
  text-decoration: none;
}
.st-cta-secondary:hover {
  background-color: #eceff4;
  border-color: rgba(17, 24, 39, 0.2);
}
.st-cta-primary:focus-visible,
.st-cta-secondary:focus-visible,
.st-pillar-card:focus-visible {
  outline: 3px solid #0068bd;
  outline-offset: 3px;
}

.st-campus-note {
  margin: 16px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: #6b7487;
  max-width: 34rem;
}

/* Hero Preview Card */
.st-preview-card {
  background: #ffffff;
  padding: 16px;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(17, 24, 39, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.st-preview-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
}
.st-preview-tag {
  font-size: 12px;
  font-weight: 500;
  color: #4b5565;
}
.st-preview-meta {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 12px;
  color: #6b7487;
  font-variant-numeric: tabular-nums;
}

.st-map-preview-canvas {
  position: relative;
  width: 100%;
  height: 224px;
  border-radius: 10px;
  overflow: hidden;
  background: #f5f7fa;
  border: 1px solid rgba(17, 24, 39, 0.08);
}
.st-map-svg {
  width: 100%; height: 100%;
  display: block;
}
.st-floating-beacon {
  position: absolute;
  background: #ffffff;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgba(17, 24, 39, 0.1);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-floating-beacon:hover {
  border-color: #0068bd;
}
.beacon-1 { top: 24px; left: 24px; }
.beacon-2 { bottom: 24px; right: 24px; }

.st-beacon-dot {
  width: 8px; height: 8px;
  border-radius: 9999px;
  flex-shrink: 0;
}
.st-dot-navy { background-color: #08254d; }
.st-dot-cobalt { background-color: #0068bd; }
.st-beacon-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.st-beacon-title {
  font-size: 12px;
  font-weight: 500;
  color: #111827;
  line-height: 1.2;
}
.st-beacon-sub {
  font-size: 12px;
  color: #6b7487;
  line-height: 1.2;
}

.st-study-card {
  background: #f5f7fa;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid rgba(17, 24, 39, 0.06);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
@media (min-width: 640px) {
  .st-study-card {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}
.st-study-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.st-study-icon {
  width: 36px; height: 36px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid rgba(17, 24, 39, 0.08);
  color: #4b5565;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.st-study-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.st-study-heading {
  display: flex;
  align-items: center;
  gap: 8px;
}
.st-study-title {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
}
.st-study-badge {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 12px;
  color: #6b7487;
}
.st-study-meta {
  font-size: 12px;
  color: #4b5565;
}
.st-study-join-btn {
  height: 36px;
  background: #0068bd;
  color: #ffffff;
  padding: 0 14px;
  border-radius: 8px;
  border: none;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-shrink: 0;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-study-join-btn:hover {
  background: #0057a0;
}

/* Metrics */
.st-metrics-section {
  background: #ffffff;
  padding: 32px 0;
  border-top: 1px solid rgba(17, 24, 39, 0.08);
  border-bottom: 1px solid rgba(17, 24, 39, 0.08);
}
.st-metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
@media (min-width: 768px) {
  .st-metrics-grid { grid-template-columns: repeat(4, 1fr); }
}
.st-metric-item {
  display: flex;
  flex-direction: column;
}
.st-metric-num {
  font-size: 32px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: #08254d;
  font-variant-numeric: tabular-nums;
}
.st-metric-title {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin-top: 6px;
}
.st-metric-sub {
  font-size: 13px;
  color: #4b5565;
  margin-top: 2px;
}

/* Pillars */
.st-pillars-section {
  padding: 64px 0;
  background: #f5f7fa;
}
.st-pillars-head {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 32px;
}
@media (min-width: 768px) {
  .st-pillars-head {
    flex-direction: row;
    align-items: flex-end;
  }
}
.st-pillar-kicker {
  font-size: 13px;
  font-weight: 500;
  color: #0068bd;
}
.st-pillar-heading {
  margin: 4px 0 0;
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 500;
  color: #111827;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.st-pillar-sub {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: #4b5565;
  max-width: 420px;
}

.st-pillars-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}
@media (min-width: 640px) {
  .st-pillars-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .st-pillars-grid { grid-template-columns: repeat(4, 1fr); }
}
.st-pillar-card {
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid rgba(17, 24, 39, 0.08);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: inherit;
  cursor: pointer;
  text-decoration: none;
  transition: border-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-pillar-card:hover {
  border-color: #0068bd;
}
.st-pillar-icon-box {
  width: 36px; height: 36px;
  border-radius: 8px;
  background: #eceff4;
  color: #4b5565;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}
.st-pillar-tag {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 12px;
  color: #6b7487;
}
.st-pillar-title {
  margin: 8px 0 6px;
  font-size: 16px;
  font-weight: 500;
  color: #111827;
}
.st-pillar-desc {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: #4b5565;
}
.st-pillar-link {
  margin-top: 20px;
  padding-top: 12px;
  border-top: 1px solid rgba(17, 24, 39, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 500;
  color: #0068bd;
}

/* Spots */
.st-spots-section {
  padding: 64px 0;
  background: #ffffff;
  border-top: 1px solid rgba(17, 24, 39, 0.08);
  border-bottom: 1px solid rgba(17, 24, 39, 0.08);
}
.st-spots-header {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 32px;
}
@media (min-width: 768px) {
  .st-spots-header {
    flex-direction: row;
    align-items: flex-end;
  }
}
.st-feed-text {
  display: inline-block;
  font-size: 13px;
  font-weight: 500;
  color: #0068bd;
  margin-bottom: 4px;
}
.st-spots-heading {
  margin: 0;
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 500;
  color: #111827;
  letter-spacing: -0.02em;
}
.st-spots-subtitle {
  max-width: 640px;
  margin: 8px 0 0;
  color: #4b5565;
  font-size: 14px;
  line-height: 22px;
}

.st-filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  background: #f5f7fa;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid rgba(17, 24, 39, 0.08);
}
.st-filter-btn {
  height: 32px;
  padding: 0 12px;
  border-radius: 6px;
  border: none;
  background: transparent;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  color: #4b5565;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-filter-btn:hover {
  background: #eceff4;
  color: #111827;
}
.st-filter-active {
  background: #08254d !important;
  color: #ffffff !important;
}

.st-spots-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}
@media (min-width: 640px) {
  .st-spots-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .st-spots-grid { grid-template-columns: repeat(4, 1fr); }
}
.st-spot-card {
  background: #f5f7fa;
  border-radius: 12px;
  border: 1px solid rgba(17, 24, 39, 0.08);
  display: flex;
  flex-direction: column;
}
.st-spot-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.st-spot-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.st-occ-pill {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 12px;
  color: #0068bd;
}
.st-spot-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #6b7487;
}
.st-spot-name {
  margin: 12px 0 2px;
  font-size: 16px;
  font-weight: 500;
  color: #111827;
}
.st-spot-loc {
  margin: 0;
  font-size: 13px;
  color: #4b5565;
}
.st-spot-matrix {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  background: #ffffff;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid rgba(17, 24, 39, 0.06);
}
.st-spot-matrix b {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #111827;
  font-variant-numeric: tabular-nums;
}
.st-spot-matrix span {
  font-size: 12px;
  color: #6b7487;
}
.st-spot-bottom {
  margin-top: auto;
  padding-top: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.st-wifi-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #4b5565;
}
.st-spot-action {
  background: transparent;
  border: none;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  color: #0068bd;
  cursor: pointer;
}
.st-spot-action:hover {
  text-decoration: underline;
}

/* CTA */
.st-cta-section {
  padding: 64px 0;
  background: #f5f7fa;
}
.st-cta-banner {
  background: #08254d;
  border-radius: 16px;
  padding: 40px 32px;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.st-cta-content {
  max-width: 600px;
}
.st-cta-kicker {
  font-size: 13px;
  font-weight: 500;
  color: #93c5fd;
}
.st-cta-heading {
  margin: 8px 0 0;
  font-size: clamp(24px, 3.5vw, 32px);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.st-cta-desc {
  margin: 12px 0 0;
  font-size: 15px;
  line-height: 24px;
  color: #cbd5e1;
}
.st-cta-form {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
@media (min-width: 640px) {
  .st-cta-form { flex-direction: row; }
}
.st-cta-input-box {
  position: relative;
  flex: 1;
}
.st-cta-icon {
  position: absolute;
  left: 12px; top: 13px;
  color: #6b7487;
  pointer-events: none;
}
.st-cta-input {
  width: 100%;
  height: 44px;
  padding: 0 14px 0 40px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: #ffffff;
  color: #111827;
  font-size: 14px;
  font-family: inherit;
}
.st-cta-input:focus {
  outline: 2px solid #0068bd;
  outline-offset: 2px;
}
.st-cta-submit {
  height: 44px;
  padding: 0 20px;
  border-radius: 8px;
  background: #0068bd;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-cta-submit:hover {
  background: #0077d4;
}
.st-cta-legal {
  margin: 12px 0 0;
  font-size: 12px;
  color: #94a3b8;
}

/* Footer */
.st-footer {
  background: #ffffff;
  border-top: 1px solid rgba(17, 24, 39, 0.08);
  padding: 24px 0;
}
.st-footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  color: #4b5565;
}
@media (min-width: 640px) {
  .st-footer-inner { flex-direction: row; }
}
.st-footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
}
.st-footer-sep { color: rgba(17, 24, 39, 0.2); }
.st-footer-links {
  display: flex;
  align-items: center;
  gap: 16px;
  color: #6b7487;
}
.st-footer-link { cursor: pointer; }
.st-footer-link:hover { color: #111827; }
.st-footer-right { color: #6b7487; }
`;
