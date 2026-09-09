import React, { useState } from 'react';
import styles from './DicePicker.module.css';

const DICE_FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

export default function DicePicker({ items, categories, currency }) {
  const [rolling, setRolling] = useState(false);
  const [diceFace, setDiceFace] = useState('🎲');
  const [picked, setPicked] = useState(null);
  const [visible, setVisible] = useState(false);

  const availableItems = items.filter(i => i.available);

  const roll = () => {
    if (rolling || availableItems.length === 0) return;
    setPicked(null);
    setVisible(false);
    setRolling(true);

    // Animate dice faces
    let count = 0;
    const interval = setInterval(() => {
      setDiceFace(DICE_FACES[Math.floor(Math.random() * 6)]);
      count++;
      if (count > 14) {
        clearInterval(interval);
        const winner = availableItems[Math.floor(Math.random() * availableItems.length)];
        const cat = categories.find(c => c.id === winner.categoryId);
        setPicked({ ...winner, categoryName: cat?.name || '', categoryIcon: cat?.icon || '' });
        setDiceFace(DICE_FACES[Math.floor(Math.random() * 6)]);
        setRolling(false);
        setTimeout(() => setVisible(true), 50);
      }
    }, 80);
  };

  if (availableItems.length === 0) return null;

  return (
    <div className={styles.wrap}>
      <button
        className={`${styles.diceBtn} ${rolling ? styles.rolling : ''}`}
        onClick={roll}
        disabled={rolling}
        title="Şansını dene!"
      >
        <span className={styles.diceIcon}>{diceFace}</span>
        <span className={styles.diceLabel}>
          {rolling ? 'Atılıyor...' : 'Bugün ne içsem?'}
        </span>
      </button>

      {picked && (
        <div className={`${styles.result} ${visible ? styles.resultVisible : ''}`}>
          <div className={styles.resultHeader}>
            <span className={styles.resultStar}>✨</span>
            <span className={styles.resultHint}>Zar senin için seçti</span>
          </div>
          {picked.image && (
            <div className={styles.resultImage}>
              <img src={picked.image} alt={picked.name} />
            </div>
          )}
          <div className={styles.resultBody}>
            <p className={styles.resultCat}>{picked.categoryIcon} {picked.categoryName}</p>
            <h3 className={styles.resultName}>{picked.name}</h3>
            {picked.description && <p className={styles.resultDesc}>{picked.description}</p>}
            <p className={styles.resultPrice}>{currency}{picked.price}</p>
          </div>
          <button className={styles.rerollBtn} onClick={roll}>
            🎲 Tekrar at
          </button>
        </div>
      )}
    </div>
  );
}
