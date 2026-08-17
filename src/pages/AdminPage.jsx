import React, { useState } from 'react';
import { useStoreContext } from '../data/StoreContext';
import AdminMenu from '../components/AdminMenu';
import AdminSettings from '../components/AdminSettings';
import { UtensilsCrossed, Settings, LogOut, Eye } from 'lucide-react';
import styles from './AdminPage.module.css';

export default function AdminPage() {
  const { settings } = useStoreContext();
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('qr_admin') === '1');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [tab, setTab] = useState('menu');

  const login = () => {
    if (pw === settings.adminPassword) {
      sessionStorage.setItem('qr_admin', '1');
      setAuthed(true);
      setErr('');
    } else {
      setErr('Yanlış şifre!');
    }
  };

  const logout = () => {
    sessionStorage.removeItem('qr_admin');
    setAuthed(false);
    setPw('');
  };

  if (!authed) {
    return (
      <div className={styles.loginWrap}>
        <div className={styles.loginCard}>
          <div className={styles.loginLogo}>🔑</div>
          <h1 className={styles.loginTitle}>Admin Paneli</h1>
          <p className={styles.loginSub}>{settings.restaurantName}</p>
          <input
            className="input"
            type="password"
            placeholder="Şifre"
            value={pw}
            onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && login()}
            autoFocus
          />
          {err && <p className={styles.loginErr}>{err}</p>}
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} onClick={login}>
            Giriş Yap
          </button>
          <p className={styles.loginHint}>Varsayılan şifre: admin123</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminWrap}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTop}>
          <div className={styles.sidebarBrand}>
            <span className={styles.sidebarIcon}>☕</span>
            <div>
              <p className={styles.sidebarName}>{settings.restaurantName}</p>
              <p className={styles.sidebarRole}>Admin</p>
            </div>
          </div>

          <nav className={styles.sidebarNav}>
            <button
              className={`${styles.navBtn} ${tab === 'menu' ? styles.navBtnActive : ''}`}
              onClick={() => setTab('menu')}
            >
              <UtensilsCrossed size={18} /> Menü Yönetimi
            </button>
            <button
              className={`${styles.navBtn} ${tab === 'settings' ? styles.navBtnActive : ''}`}
              onClick={() => setTab('settings')}
            >
              <Settings size={18} /> Ayarlar
            </button>
          </nav>
        </div>

        <div className={styles.sidebarBottom}>
          <a href="/" target="_blank" className={styles.navBtn}>
            <Eye size={18} /> Menüyü Görüntüle
          </a>
          <button className={`${styles.navBtn} ${styles.navBtnLogout}`} onClick={logout}>
            <LogOut size={18} /> Çıkış
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className={styles.mobileBar}>
        <span className={styles.mobileBrand}>{settings.restaurantName} Admin</span>
        <div className={styles.mobileTabs}>
          <button className={tab === 'menu' ? styles.mobileTabActive : ''} onClick={() => setTab('menu')}>Menü</button>
          <button className={tab === 'settings' ? styles.mobileTabActive : ''} onClick={() => setTab('settings')}>Ayarlar</button>
          <a href="/" target="_blank">👁</a>
          <button onClick={logout}>Çıkış</button>
        </div>
      </div>

      <main className={styles.content}>
        {tab === 'menu' && <AdminMenu />}
        {tab === 'settings' && <AdminSettings />}
      </main>
    </div>
  );
}
