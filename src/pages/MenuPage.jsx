import React, { useState, useEffect } from 'react';
import { useStoreContext } from '../data/StoreContext';
import styles from './MenuPage.module.css';

function LoadingScreen() {
  return (
    <div className={styles.loadingScreen}>
      <div className={styles.loadingSpinner} />
      <p>Menü hazırlanıyor...</p>
    </div>
  );
}

function AccordionSection({ cat, items, currency }) {
  const [open, setOpen] = useState(false);
  const catItems = items
    .filter(i => i.categoryId === cat.id && i.available)
    .sort((a, b) => a.order - b.order);

  if (catItems.length === 0) return null;

  return (
    <div className={`${styles.accordion} ${open ? styles.accordionOpen : ''}`}>
      <button className={styles.accordionHeader} onClick={() => setOpen(o => !o)}>
        <span className={styles.accordionIcon}>{cat.icon}</span>
        <span className={styles.accordionTitle}>{cat.name}</span>
        <span className={styles.accordionCount}>{catItems.length} ürün</span>
        <span className={styles.accordionChevron}>{open ? '▲' : '▼'}</span>
      </button>

      <div className={styles.accordionBody}>
        <div className={styles.accordionInner}>
          {catItems.map(item => (
            <div key={item.id} className={styles.itemCard}>
              {item.image && (
                <div className={styles.itemImage}>
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
              )}
              <div className={styles.itemBody}>
                <div className={styles.itemTop}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <span className={styles.itemPrice}>{currency}{item.price}</span>
                </div>
                {item.description && <p className={styles.itemDesc}>{item.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const { settings, categories, items, loading, error } = useStoreContext();

  useEffect(() => {
    if (settings.accentColor) {
      document.documentElement.style.setProperty('--accent', settings.accentColor);
    }
  }, [settings.accentColor]);

  if (loading) return <LoadingScreen />;
  if (error) return (
    <div className={styles.errorScreen}>
      <p>⚠️ {error}</p>
    </div>
  );

  const sortedCats = [...categories].sort((a, b) => a.order - b.order);

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        {settings.logo && <img src={settings.logo} alt="logo" className={styles.logo} />}
        {settings.restaurantName && <h1 className={styles.restaurantName}>{settings.restaurantName}</h1>}
        {settings.tagline && <p className={styles.tagline}>{settings.tagline}</p>}
      </header>

      {/* Accordion menu */}
      <main className={styles.main}>
        {sortedCats.length === 0 ? (
          <p className={styles.empty}>Menü henüz hazırlanıyor...</p>
        ) : (
          sortedCats.map(cat => (
            <AccordionSection
              key={cat.id}
              cat={cat}
              items={items}
              currency={settings.currency || '₺'}
            />
          ))
        )}
      </main>

      {/* Footer */}
      {(settings.address || settings.phone || settings.instagram) && (
        <footer className={styles.footer}>
          {settings.address && <p>📍 {settings.address}</p>}
          {settings.phone && <p>📞 {settings.phone}</p>}
          {settings.instagram && (
            <a href={`https://instagram.com/${settings.instagram.replace('@', '')}`} target="_blank" rel="noreferrer">
              📷 {settings.instagram}
            </a>
          )}
        </footer>
      )}
    </div>
  );
}
