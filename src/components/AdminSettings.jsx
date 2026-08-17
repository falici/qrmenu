import React, { useState } from 'react';
import { useStoreContext } from '../data/StoreContext';
import styles from './AdminSettings.module.css';

const COLORS = ['#8B5E3C', '#2D6A4F', '#1D3557', '#7B2D8B', '#C1440E', '#3D405B', '#1B4332', '#6B3A2A'];

export default function AdminSettings() {
  const { settings, setSettings, resetToDefaults } = useStoreContext();
  const [form, setForm] = useState({ ...settings });
  const [saved, setSaved] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const save = () => {
    setSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Ayarlar</h1>
          <p className={styles.pageSubtitle}>Kafe/restoran bilgilerini düzenleyin</p>
        </div>
      </div>

      <div className={styles.sections}>

        <section className="card">
          <h2 className={styles.sectionTitle}>Temel Bilgiler</h2>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label>İşletme Adı</label>
              <input className="input" value={form.restaurantName} onChange={e => set('restaurantName', e.target.value)} placeholder="Kafe adı" />
            </div>
            <div className={styles.field}>
              <label>Slogan / Alt başlık</label>
              <input className="input" value={form.tagline} onChange={e => set('tagline', e.target.value)} placeholder="Her yudumda bir hikaye..." />
            </div>
            <div className={styles.field}>
              <label>Para Birimi Sembolü</label>
              <input className="input" style={{ maxWidth: 80 }} value={form.currency} onChange={e => set('currency', e.target.value)} placeholder="₺" />
            </div>
            <div className={styles.field}>
              <label>Logo URL (isteğe bağlı)</label>
              <input className="input" value={form.logo} onChange={e => set('logo', e.target.value)} placeholder="https://..." />
              {form.logo && <img src={form.logo} alt="logo preview" className={styles.logoPreview} />}
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className={styles.sectionTitle}>Tema Rengi</h2>
          <div className={styles.colorGrid}>
            {COLORS.map(c => (
              <button
                key={c}
                className={`${styles.colorBtn} ${form.accentColor === c ? styles.colorBtnActive : ''}`}
                style={{ background: c }}
                onClick={() => set('accentColor', c)}
              />
            ))}
          </div>
          <div className={styles.field} style={{ marginTop: 16 }}>
            <label>Özel renk kodu</label>
            <div className={styles.colorInputRow}>
              <input
                type="color"
                value={form.accentColor}
                onChange={e => set('accentColor', e.target.value)}
                className={styles.colorPicker}
              />
              <input className="input" value={form.accentColor} onChange={e => set('accentColor', e.target.value)} placeholder="#8B5E3C" />
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className={styles.sectionTitle}>İletişim Bilgileri</h2>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label>Telefon</label>
              <input className="input" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+90 555 000 00 00" />
            </div>
            <div className={styles.field}>
              <label>Adres</label>
              <input className="input" value={form.address} onChange={e => set('address', e.target.value)} placeholder="Mahalle, Sokak No, İlçe/Şehir" />
            </div>
            <div className={styles.field}>
              <label>Instagram kullanıcı adı</label>
              <input className="input" value={form.instagram} onChange={e => set('instagram', e.target.value)} placeholder="@kafem" />
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className={styles.sectionTitle}>Güvenlik</h2>
          <div className={styles.field}>
            <label>Admin Şifresi</label>
            <input className="input" type="password" value={form.adminPassword} onChange={e => set('adminPassword', e.target.value)} placeholder="Yeni şifre" />
            <p className={styles.hint}>Şifreyi değiştirirseniz tekrar giriş yapmanız gerekecek.</p>
          </div>
        </section>

        <section className="card">
          <h2 className={styles.sectionTitle} style={{ color: '#DC2626' }}>Tehlikeli Alan</h2>
          <p className={styles.hint} style={{ marginBottom: 12 }}>Tüm menü ve ayarları sıfırlar, geri alınamaz.</p>
          <button className="btn btn-danger" onClick={() => {
            if (window.confirm('Her şey sıfırlanacak, emin misiniz?')) resetToDefaults();
          }}>Varsayılana Sıfırla</button>
        </section>

      </div>

      <div className={styles.saveBar}>
        <button className="btn btn-primary" onClick={save} style={{ minWidth: 120, justifyContent: 'center' }}>
          {saved ? '✓ Kaydedildi!' : 'Kaydet'}
        </button>
      </div>
    </div>
  );
}
