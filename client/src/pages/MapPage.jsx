import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import api from '../api';
import PlaceMap from '../components/PlaceMap';
import { CardSkeletonList } from '../components/LoadingSkeleton';

const EMPTY_LOCATION_DRAFT = {
  name: '',
  type: 'study_spot',
  address: '',
  short_description: '',
  description: ''
};

export default function MapPage() {
  const [searchParams] = useSearchParams();
  const { refreshProfile, user } = useAuth();
  const isOrganization = user?.role === 'organization';
  const isAdmin = user?.role === 'admin';
  const [places, setPlaces] = useState([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);
  const [placeSearch, setPlaceSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [placeGroups, setPlaceGroups] = useState([]);
  const [groupsLoading, setGroupsLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const [locationMode, setLocationMode] = useState(null);
  const [locationDraft, setLocationDraft] = useState(EMPTY_LOCATION_DRAFT);
  const [draftPin, setDraftPin] = useState(null);
  const [locationError, setLocationError] = useState('');
  const [savingLocation, setSavingLocation] = useState(false);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 4000);
  };

  const loadMapData = async () => {
    try {
      const { data } = await api.get('/locations/live');
      setPlaces(data);
      const placeQuery = searchParams.get('place');
      setSelectedPlaceId((current) => (
        current ?? (placeQuery ? Number(placeQuery) : data[0]?.id ?? null)
      ));
    } catch (err) {
      console.error('Failed to load Campus Radar:', err);
      showToast(err.response?.data?.error || 'Data Campus Radar gagal dimuat.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMapData();
    const interval = setInterval(loadMapData, 30000);
    return () => clearInterval(interval);
  }, [searchParams, isAdmin]);

  useEffect(() => {
    let active = true;
    if (!selectedPlaceId || isOrganization || isAdmin) {
      setPlaceGroups([]);
      setGroupsLoading(false);
      return undefined;
    }
    setPlaceGroups([]);
    setGroupsLoading(true);
    api.get(`/groups?location=${selectedPlaceId}`)
      .then((response) => {
        if (active) setPlaceGroups(response.data);
      })
      .catch((err) => console.error('Failed to load Open Party at this location:', err))
      .finally(() => {
        if (active) setGroupsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedPlaceId, isOrganization, isAdmin]);

  const normalizedSearch = placeSearch.trim().toLowerCase();
  const visiblePlaces = places.filter((place) => {
    const matchesType = !typeFilter || place.type === typeFilter;
    const matchesSearch = !normalizedSearch
      || [place.name, place.address, place.short_description, place.description]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedSearch));
    return matchesType && matchesSearch;
  });
  const selectedPlace = visiblePlaces.find((place) => place.id === selectedPlaceId);
  const placeTypes = [...new Set(places.map((place) => place.type).filter(Boolean))];
  const mapCenter = useMemo(
    () => selectedPlace ? [selectedPlace.latitude, selectedPlace.longitude] : null,
    [selectedPlace?.latitude, selectedPlace?.longitude]
  );

  const startAddingLocation = () => {
    setLocationMode('create');
    setLocationDraft(EMPTY_LOCATION_DRAFT);
    setDraftPin(null);
    setLocationError('');
    setSelectedPlaceId(null);
  };

  const startEditingLocation = () => {
    if (!selectedPlace) return;
    setLocationMode('edit');
    setLocationDraft({
      name: selectedPlace.name,
      type: selectedPlace.type,
      address: selectedPlace.address || '',
      short_description: selectedPlace.short_description || '',
      description: selectedPlace.description || ''
    });
    setDraftPin({
      latitude: Number(selectedPlace.latitude),
      longitude: Number(selectedPlace.longitude)
    });
    setLocationError('');
  };

  const cancelLocationEdit = () => {
    setLocationMode(null);
    setLocationDraft(EMPTY_LOCATION_DRAFT);
    setDraftPin(null);
    setLocationError('');
  };

  const handleSaveLocation = async (event) => {
    event.preventDefault();
    if (!draftPin) {
      setLocationError('Klik peta untuk menentukan titik lokasi.');
      return;
    }

    setSavingLocation(true);
    setLocationError('');
    const payload = {
      ...locationDraft,
      latitude: draftPin.latitude,
      longitude: draftPin.longitude
    };

    try {
      const response = locationMode === 'edit'
        ? await api.patch(`/admin/locations/${selectedPlaceId}`, payload)
        : await api.post('/admin/locations', payload);
      const savedId = response.data.id || selectedPlaceId;
      showToast(response.data.message);
      setLocationMode(null);
      setDraftPin(null);
      await loadMapData();
      if (savedId) setSelectedPlaceId(savedId);
    } catch (err) {
      console.error('Failed to save Campus Radar location:', err);
      setLocationError(err.response?.data?.error || 'Lokasi gagal disimpan.');
    } finally {
      setSavingLocation(false);
    }
  };

  const handleRemoveLocation = async (location) => {
    if (!window.confirm(`Arsipkan ${location.name} dari Campus Radar? Riwayat event dan study group tetap dipertahankan.`)) return;
    try {
      const response = await api.delete(`/admin/locations/${location.id}`);
      setPlaces((current) => current.filter((place) => place.id !== location.id));
      setSelectedPlaceId(null);
      showToast(response.data.message);
    } catch (err) {
      console.error('Failed to archive Campus Radar location:', err);
      showToast(err.response?.data?.error || 'Lokasi gagal diarsipkan.');
    }
  };

  const handleJoinGroup = async (groupId) => {
    try {
      const response = await api.post(`/groups/${groupId}/join`);
      showToast(response.data.points?.awarded > 0
        ? `+${response.data.points.awarded} points earned!`
        : 'Berhasil bergabung dengan Open Party.');
      refreshProfile();
      await loadMapData();
      const groupsResponse = await api.get(`/groups?location=${selectedPlaceId}`);
      setPlaceGroups(groupsResponse.data);
    } catch (err) {
      showToast(err.response?.data?.error || 'Tidak dapat bergabung dengan Open Party.');
    }
  };

  const handleRate = async (rating) => {
    try {
      const response = await api.post(`/locations/${selectedPlace.id}/rating`, { rating });
      setPlaces((current) => current.map((place) => (
        place.id === selectedPlace.id ? { ...place, ...response.data } : place
      )));
      showToast('Rating tempat berhasil disimpan.');
    } catch (err) {
      showToast(err.response?.data?.error || 'Rating tempat gagal disimpan.');
    }
  };

  const handleMapPick = ({ lat, lng }) => {
    setDraftPin({ latitude: lat, longitude: lng });
    setLocationError('');
  };

  return (
    <div className="map-page-layout map-stitch-page">
      {toast && <div className="toast-pill" role="status">{toast}</div>}

      <section className="map-discovery-header">
        <div className="map-discovery-topline">
          <div>
            <span className="eyebrow">ITB Ganesha · Radar kampus</span>
            <h1>Temukan spot belajar di sekitar</h1>
          </div>
          <span className="map-live-count"><span aria-hidden="true">●</span> {places.length} lokasi terpantau</span>
        </div>
        <div className="map-discovery-controls">
          <label className="map-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Cari gedung, spot, atau fasilitas..."
              value={placeSearch}
              onChange={(event) => setPlaceSearch(event.target.value)}
            />
          </label>
          <div className="map-type-filters" aria-label="Filter tipe lokasi">
            <button type="button" className={!typeFilter ? 'active' : ''} onClick={() => setTypeFilter('')}>
              Semua spot
            </button>
            {placeTypes.map((type) => (
              <button type="button" className={typeFilter === type ? 'active' : ''} key={type} onClick={() => setTypeFilter(type)}>
                {type.replace(/_/g, ' ')}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="map-view-column">
        <div className="map-top-bar">
          <div>
            <h3>Live Campus Radar</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
              Jumlah mahasiswa yang sedang belajar diperbarui otomatis.
            </span>
          </div>
          <span className="map-live-count">{places.length} lokasi</span>
        </div>

        <div className="map-render-container">
          <PlaceMap
            mini={false}
            places={visiblePlaces}
            selectedId={selectedPlaceId}
            onSelect={setSelectedPlaceId}
            pickMode={isAdmin && Boolean(locationMode)}
            onPick={handleMapPick}
            draftPin={draftPin}
            center={mapCenter}
          />
        </div>

        <div className="map-legend">
          <span><span className="legend-dot dot-blue" /> Lokasi belajar</span>
          <span><span className="legend-dot dot-orange" /> Lokasi terpilih</span>
        </div>
      </div>

      <div className="map-side-panel">
        {isAdmin ? (
          <section className="map-admin-panel" aria-label="Pengelolaan lokasi Campus Radar">
            <div className="map-admin-panel-heading">
              <span className="eyebrow">Admin Campus Radar</span>
              <h2>Kelola lokasi peta</h2>
              <p>Tambahkan tempat kampus, pilih pin di peta, atau perbarui lokasi yang sudah terdaftar.</p>
            </div>

            {locationMode ? (
              <form className="auth-form map-location-form" onSubmit={handleSaveLocation}>
                <h3>{locationMode === 'edit' ? 'Edit lokasi' : 'Tambah lokasi baru'}</h3>
                <p className="map-pin-instructions">Klik peta untuk memilih atau memindahkan pin.</p>
                <div className="map-pin-coordinates" aria-live="polite">
                  {draftPin
                    ? `${draftPin.latitude.toFixed(6)}, ${draftPin.longitude.toFixed(6)}`
                    : 'Koordinat belum dipilih'}
                </div>
                <label className="form-group">
                  <span>Nama lokasi *</span>
                  <input
                    required
                    maxLength={150}
                    value={locationDraft.name}
                    onChange={(event) => setLocationDraft((current) => ({ ...current, name: event.target.value }))}
                  />
                </label>
                <label className="form-group">
                  <span>Tipe lokasi *</span>
                  <select
                    required
                    value={locationDraft.type}
                    onChange={(event) => setLocationDraft((current) => ({ ...current, type: event.target.value }))}
                  >
                    <option value="study_spot">Tempat belajar</option>
                    <option value="meeting_room">Ruang rapat</option>
                    <option value="event_venue">Venue event</option>
                  </select>
                </label>
                <label className="form-group">
                  <span>Alamat</span>
                  <input
                    maxLength={255}
                    value={locationDraft.address}
                    onChange={(event) => setLocationDraft((current) => ({ ...current, address: event.target.value }))}
                  />
                </label>
                <label className="form-group">
                  <span>Deskripsi singkat</span>
                  <input
                    maxLength={200}
                    value={locationDraft.short_description}
                    onChange={(event) => setLocationDraft((current) => ({ ...current, short_description: event.target.value }))}
                  />
                </label>
                <label className="form-group">
                  <span>Deskripsi fasilitas</span>
                  <textarea
                    rows={3}
                    maxLength={5000}
                    value={locationDraft.description}
                    onChange={(event) => setLocationDraft((current) => ({ ...current, description: event.target.value }))}
                  />
                </label>
                {locationError && <p className="alert-error" role="alert">{locationError}</p>}
                <div className="map-location-actions">
                  <button type="button" className="btn-secondary" onClick={cancelLocationEdit} disabled={savingLocation}>
                    Batal
                  </button>
                  <button type="submit" className="btn-primary" disabled={savingLocation}>
                    {savingLocation ? 'Menyimpan…' : locationMode === 'edit' ? 'Simpan perubahan' : 'Simpan lokasi'}
                  </button>
                </div>
              </form>
            ) : (
              <>
                <button type="button" className="btn-primary map-add-location" onClick={startAddingLocation}>
                  + Tambah pin lokasi
                </button>
                {selectedPlace ? (
                  <article className="map-admin-location">
                    <span className="tag-subject">{selectedPlace.type.replace(/_/g, ' ')}</span>
                    <h3>{selectedPlace.name}</h3>
                    <p>{selectedPlace.address || 'Alamat belum tersedia'}</p>
                    <small>{Number(selectedPlace.latitude).toFixed(6)}, {Number(selectedPlace.longitude).toFixed(6)}</small>
                    <div className="map-location-actions">
                      <button type="button" className="btn-secondary" onClick={startEditingLocation}>
                        Edit / pindahkan
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => handleRemoveLocation(selectedPlace)}
                      >
                        Arsipkan lokasi
                      </button>
                    </div>
                  </article>
                ) : loading ? (
                  <CardSkeletonList count={2} />
                ) : (
                  <p className="empty-state">Pilih pin pada peta untuk melihat atau mengelola lokasi.</p>
                )}
              </>
            )}
          </section>
        ) : loading ? (
          <CardSkeletonList count={2} />
        ) : selectedPlace ? (
          <div>
            <div className="side-panel-header">
              <span className="tag-subject" style={{ textTransform: 'capitalize' }}>
                {selectedPlace.type.replace(/_/g, ' ')}
              </span>
              <h2 style={{ marginTop: '0.4rem' }}>{selectedPlace.name}</h2>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                {selectedPlace.address || 'Area kampus'}
              </p>
              <div className="place-rating-summary" aria-label={`Rating ${selectedPlace.rating.toFixed(1)} dari 5`}>
                <span aria-hidden="true">{'★'.repeat(Math.round(selectedPlace.rating))}{'☆'.repeat(5 - Math.round(selectedPlace.rating))}</span>
                <strong>{selectedPlace.rating.toFixed(1)}</strong>
                <small>({selectedPlace.rating_count} rating)</small>
              </div>
              {user?.role !== 'admin' && (
                <div className="place-rating-input" role="group" aria-label={`Beri rating untuk ${selectedPlace.name}`}>
                  <span>{selectedPlace.user_rating ? 'Rating Anda' : 'Beri rating'}</span>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      type="button"
                      key={rating}
                      aria-label={`${rating} dari 5 bintang`}
                      aria-pressed={selectedPlace.user_rating === rating}
                      className={rating <= (selectedPlace.user_rating || 0) ? 'is-selected' : ''}
                      onClick={() => handleRate(rating)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              )}
              <div style={{ marginTop: '0.6rem' }} className="live-headcount-badge">
                ● {selectedPlace.active_people || 0} mahasiswa belajar · {selectedPlace.active_groups || 0} Open Party aktif
              </div>
              <p style={{ fontSize: '0.9rem', marginTop: '0.75rem', lineHeight: 1.5 }}>
                {isOrganization
                  ? selectedPlace.description || selectedPlace.short_description
                  : selectedPlace.short_description || selectedPlace.description}
              </p>
            </div>

            {!isOrganization && (
              <>
                <hr style={{ margin: '1.25rem 0', borderColor: 'var(--border)' }} />
                <div className="side-panel-groups">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <h4>Open Party di lokasi ini</h4>
                    <Link to="/groups/new" className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                      + Buat Open Party
                    </Link>
                  </div>
                  {groupsLoading ? (
                    <CardSkeletonList count={2} />
                  ) : placeGroups.length === 0 ? (
                    <p className="empty-state">Belum ada Open Party mendatang di lokasi ini.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {placeGroups.map((group) => (
                        <div key={group.id} className="group-mini-card">
                          <span className="tag-subject">{group.subject}</span>
                          <strong style={{ display: 'block', margin: '0.2rem 0' }}>{group.title}</strong>
                          <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                            {new Date(group.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · {group.member_count}/{group.max_members} mahasiswa
                          </span>
                          <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.4rem' }}>
                            <Link to={`/groups/${group.id}`} className="btn-secondary" style={{ fontSize: '0.75rem', flex: 1, textAlign: 'center' }}>
                              Lihat detail
                            </Link>
                            {group.is_member ? (
                              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ok)', padding: '0.3rem 0.5rem' }}>
                                ✓ Bergabung
                              </span>
                            ) : group.status === 'full' ? (
                              <span style={{ fontSize: '0.75rem', color: 'var(--danger)', padding: '0.3rem 0.5rem' }}>
                                Penuh
                              </span>
                            ) : (
                              <button type="button" onClick={() => handleJoinGroup(group.id)} className="btn-primary" style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}>
                                Gabung
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="empty-state" style={{ marginTop: '3rem' }}>
            {places.length === 0 ? 'Belum ada lokasi aktif di Campus Radar.' : 'Pilih lokasi yang terlihat untuk membaca detailnya.'}
          </div>
        )}
      </div>
    </div>
  );
}
