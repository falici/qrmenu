import React, { useState, useEffect, useRef } from 'react';
import { useStoreContext } from '../data/StoreContext';
import styles from './MenuPage.module.css';

export default function MenuPage() {
  const { settings, categories, items } = useStoreContext();
  const [activeCategory, setActiveCategory] = useState(null);
  const categoryRefs = useRef({});

  const sortedCats = [...categories].sort((a, b) => a.order - b.order);

  useEffect(() => {
    if (sortedCats.length > 0 && !activeCategory) {
      setActiveCategory(sortedCats[0].id);
    }
  }, [sortedCats]);

  // Apply accent color
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', settings.accentColor || '#8B5E3C');
  }, [settings.accentColor]);

  const scrollToCategory = (catId) => {
    setActiveCategory(catId);
    const el = categoryRefs.current[catId];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Track active category on scroll
  useEffect(() => {
    const handleScroll = () => {
      for (const cat of [...sortedCats].reverse()) {
        const el = categoryRefs.current[cat.id];
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveCategory(cat.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sortedCats]);

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        {settings.logo && <img src={settings.logo} alt="logo" className={styles.logo} />}
        <h1 className={styles.restaurantName}>{settings.restaurantName}</h1>
        {settings.tagline && <p className={styles.tagline}>{settings.tagline}</p>}
      </header>

      {/* Sticky category nav */}
      <nav className={styles.catNav}>
        <div className={styles.catNavInner}>
          {sortedCats.map(cat => (
            <button
              key={cat.id}
              className={`${styles.catBtn} ${activeCategory === cat.id ? styles.catBtnActive : ''}`}
              onClick={() => scrollToCategory(cat.id)}
            >
              <span>{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Menu sections */}
      <main className={styles.main}>
        {sortedCats.map(cat => {
          const catItems = items
            .filter(i => i.categoryId === cat.id && i.available)
            .sort((a, b) => a.order - b.order);

          if (catItems.length === 0) return null;

          return (
            <section
              key={cat.id}
              ref={el => categoryRefs.current[cat.id] = el}
              className={styles.section}
            >
              <div className={styles.sectionHeader}>
                <span className={styles.sectionIcon}>{cat.icon}</span>
                <h2 className={styles.sectionTitle}>{cat.name}</h2>
              </div>
              <div className={styles.itemGrid}>
                {catItems.map(item => (
                  <div key={item.id} className={styles.itemCard}>
                    {item.image && (
                      <div className={styles.itemImage}>
                        <img src={item.image} alt={item.name} />
                      </div>
                    )}
                    <div className={styles.itemBody}>
                      <div className={styles.itemTop}>
                        <h3 className={styles.itemName}>{item.name}</h3>
                        <span className={styles.itemPrice}>
                          {settings.currency}{item.price}
                        </span>
                      </div>
                      {item.description && (
                        <p className={styles.itemDesc}>{item.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        {settings.address && <p>📍 {settings.address}</p>}
        {settings.phone && <p>📞 {settings.phone}</p>}
        {settings.instagram && (
          <a href={`https://instagram.com/${settings.instagram.replace('@','')}`} target="_blank" rel="noreferrer">
            Instagram: {settings.instagram}
          </a>
        )}
        <p className={styles.footerCredit}>QR Menü Sistemi</p>
      </footer>
    </div>
  );
}
