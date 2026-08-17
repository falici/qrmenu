export const defaultSettings = {
  restaurantName: "Café Aroma",
  tagline: "Her yudumda bir hikaye",
  currency: "₺",
  accentColor: "#8B5E3C",
  logo: "",
  instagram: "",
  phone: "",
  address: "",
  adminPassword: "admin123",
};

export const defaultCategories = [
  { id: "cat-1", name: "Sıcak İçecekler", icon: "☕", order: 0 },
  { id: "cat-2", name: "Soğuk İçecekler", icon: "🧋", order: 1 },
  { id: "cat-3", name: "Kahvaltı", icon: "🍳", order: 2 },
  { id: "cat-4", name: "Tatlılar", icon: "🍰", order: 3 },
];

export const defaultItems = [
  { id: "item-1", categoryId: "cat-1", name: "Filtre Kahve", description: "Günlük taze çekilen, tek kökenli kahve", price: 65, image: "", available: true, order: 0 },
  { id: "item-2", categoryId: "cat-1", name: "Cappuccino", description: "Espresso, buharlı süt ve yoğun köpük", price: 75, image: "", available: true, order: 1 },
  { id: "item-3", categoryId: "cat-1", name: "Latte", description: "Çift shot espresso ile kremamsı süt", price: 80, image: "", available: true, order: 2 },
  { id: "item-4", categoryId: "cat-1", name: "Türk Kahvesi", description: "Geleneksel taş dibekte pişirilmiş", price: 55, image: "", available: true, order: 3 },
  { id: "item-5", categoryId: "cat-2", name: "Cold Brew", description: "12 saat soğuk demleme, yoğun aroma", price: 85, image: "", available: true, order: 0 },
  { id: "item-6", categoryId: "cat-2", name: "Limonata", description: "Taze sıkılmış limon, nane, soda", price: 60, image: "", available: true, order: 1 },
  { id: "item-7", categoryId: "cat-2", name: "Mango Smoothie", description: "Taze mango, yoğurt, bal", price: 75, image: "", available: true, order: 2 },
  { id: "item-8", categoryId: "cat-3", name: "Serpme Kahvaltı", description: "Peynir çeşitleri, zeytin, domates, yumurta, reçel (1 kişilik)", price: 250, image: "", available: true, order: 0 },
  { id: "item-9", categoryId: "cat-3", name: "Avokado Toast", description: "Ekşi maya ekmek, avokado, poşe yumurta, feta", price: 145, image: "", available: true, order: 1 },
  { id: "item-10", categoryId: "cat-4", name: "Cheesecake", description: "New York usulü, orman meyveli sos", price: 95, image: "", available: true, order: 0 },
  { id: "item-11", categoryId: "cat-4", name: "Brownie", description: "Sıcak servis, dondurma ile", price: 85, image: "", available: true, order: 1 },
];
