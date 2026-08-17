import React, { useState } from 'react';
import { useStoreContext } from '../data/StoreContext';
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import styles from './AdminMenu.module.css';

function ItemForm({ item, categoryId, onSave, onCancel }) {
  const { settings } = useStoreContext();
  const [form, setForm] = useState(item || { name: '', description: '', price: '', image: '', categoryId });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className={styles.itemForm}>
      <div className={styles.formRow}>
        <div className={styles.formField}>
          <label>Ürün Adı *</label>
          <input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Örn: Cappuccino" />
        </div>
        <div className={styles.formField} style={{ maxWidth: 120 }}>
          <label>Fiyat ({settings.currency}) *</label>
          <input className="input" type="number" value={form.price} onChange={e => set('price', Number(e.target.value))} placeholder="0" />
        </div>
      </div>
      <div className={styles.formField}>
        <label>Açıklama</label>
        <textarea className="input" rows={2} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Kısa açıklama..." style={{ resize: 'vertical' }} />
      </div>
      <div className={styles.formField}>
        <label>Görsel URL (isteğe bağlı)</label>
        <input className="input" value={form.image} onChange={e => set('image', e.target.value)} placeholder="https://..." />
      </div>
      <div className={styles.formActions}>
        <button className="btn btn-ghost" onClick={onCancel}>İptal</button>
        <button className="btn btn-primary" onClick={() => form.name && form.price && onSave(form)}>
          Kaydet
        </button>
      </div>
    </div>
  );
}

function CategoryBlock({ cat }) {
  const { items, addItem, updateItem, deleteItem, toggleItemAvailability, updateCategory, deleteCategory } = useStoreContext();
  const [open, setOpen] = useState(true);
  const [editingCat, setEditingCat] = useState(false);
  const [catForm, setCatForm] = useState({ name: cat.name, icon: cat.icon });
  const [addingItem, setAddingItem] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const catItems = items.filter(i => i.categoryId === cat.id).sort((a, b) => a.order - b.order);

  const saveCat = () => {
    updateCategory(cat.id, catForm);
    setEditingCat(false);
  };

  return (
    <div className={styles.catBlock}>
      <div className={styles.catHeader}>
        {editingCat ? (
          <div className={styles.catEditRow}>
            <input className="input" style={{ width: 60 }} value={catForm.icon} onChange={e => setCatForm(f => ({ ...f, icon: e.target.value }))} placeholder="Icon" />
            <input className="input" value={catForm.name} onChange={e => setCatForm(f => ({ ...f, name: e.target.value }))} placeholder="Kategori adı" />
            <button className="btn btn-primary" onClick={saveCat}>Kaydet</button>
            <button className="btn btn-ghost" onClick={() => setEditingCat(false)}>İptal</button>
          </div>
        ) : (
          <>
            <button className={styles.catToggle} onClick={() => setOpen(o => !o)}>
              <span className={styles.catIcon}>{cat.icon}</span>
              <span className={styles.catName}>{cat.name}</span>
              <span className={styles.catCount}>{catItems.length} ürün</span>
              {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            <div className={styles.catActions}>
              <button className="btn btn-ghost" title="Düzenle" onClick={() => { setCatForm({ name: cat.name, icon: cat.icon }); setEditingCat(true); }}>
                <Pencil size={15} />
              </button>
              <button className="btn btn-danger" title="Sil" onClick={() => window.confirm(`"${cat.name}" kategorisini ve tüm ürünlerini sil?`) && deleteCategory(cat.id)}>
                <Trash2 size={15} />
              </button>
            </div>
          </>
        )}
      </div>

      {open && (
        <div className={styles.catBody}>
          {catItems.map(item => (
            <div key={item.id} className={`${styles.itemRow} ${!item.available ? styles.itemUnavail : ''}`}>
              {editingItem === item.id ? (
                <ItemForm
                  item={item}
                  categoryId={cat.id}
                  onSave={(data) => { updateItem(item.id, data); setEditingItem(null); }}
                  onCancel={() => setEditingItem(null)}
                />
              ) : (
                <>
                  <div className={styles.itemInfo}>
                    {item.image && <img src={item.image} alt={item.name} className={styles.itemThumb} />}
                    <div>
                      <p className={styles.itemName}>{item.name}</p>
                      {item.description && <p className={styles.itemDesc}>{item.description}</p>}
                    </div>
                  </div>
                  <div className={styles.itemRight}>
                    <span className={styles.itemPrice}>₺{item.price}</span>
                    <button title={item.available ? 'Gizle' : 'Göster'} className="btn btn-ghost" onClick={() => toggleItemAvailability(item.id)}>
                      {item.available ? <Eye size={15} /> : <EyeOff size={15} />}
                    </button>
                    <button className="btn btn-ghost" onClick={() => setEditingItem(item.id)}><Pencil size={15} /></button>
                    <button className="btn btn-danger" onClick={() => window.confirm(`"${item.name}" silinsin?`) && deleteItem(item.id)}><Trash2 size={15} /></button>
                  </div>
                </>
              )}
            </div>
          ))}

          {addingItem ? (
            <ItemForm
              categoryId={cat.id}
              onSave={(data) => { addItem(data); setAddingItem(false); }}
              onCancel={() => setAddingItem(false)}
            />
          ) : (
            <button className={styles.addItemBtn} onClick={() => setAddingItem(true)}>
              <Plus size={16} /> Ürün Ekle
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function AdminMenu() {
  const { categories, addCategory } = useStoreContext();
  const [addingCat, setAddingCat] = useState(false);
  const [newCat, setNewCat] = useState({ name: '', icon: '🍽️' });

  const sortedCats = [...categories].sort((a, b) => a.order - b.order);

  const handleAddCat = () => {
    if (!newCat.name) return;
    addCategory(newCat);
    setNewCat({ name: '', icon: '🍽️' });
    setAddingCat(false);
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Menü Yönetimi</h1>
          <p className={styles.pageSubtitle}>{categories.length} kategori · {categories.reduce((s, c) => s, 0)} ürün</p>
        </div>
        <button className="btn btn-primary" onClick={() => setAddingCat(true)}>
          <Plus size={16} /> Kategori Ekle
        </button>
      </div>

      {addingCat && (
        <div className={`card ${styles.addCatForm}`}>
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 14 }}>Yeni Kategori</h3>
          <div className={styles.formRow}>
            <div className={styles.formField} style={{ maxWidth: 80 }}>
              <label>İkon</label>
              <input className="input" value={newCat.icon} onChange={e => setNewCat(f => ({ ...f, icon: e.target.value }))} placeholder="☕" />
            </div>
            <div className={styles.formField}>
              <label>Kategori Adı *</label>
              <input className="input" value={newCat.name} onChange={e => setNewCat(f => ({ ...f, name: e.target.value }))} placeholder="Örn: Sıcak İçecekler" autoFocus />
            </div>
          </div>
          <div className={styles.formActions}>
            <button className="btn btn-ghost" onClick={() => setAddingCat(false)}>İptal</button>
            <button className="btn btn-primary" onClick={handleAddCat}>Ekle</button>
          </div>
        </div>
      )}

      <div className={styles.catList}>
        {sortedCats.map(cat => (
          <CategoryBlock key={cat.id} cat={cat} />
        ))}
      </div>

      {categories.length === 0 && (
        <div className={styles.empty}>
          <p>Henüz kategori yok.</p>
          <p>Başlamak için "Kategori Ekle" butonuna tıklayın.</p>
        </div>
      )}
    </div>
  );
}
