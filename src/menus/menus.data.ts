export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวหมูกรอบ', shop: 'ร้านเจ๊นิด', category: 'rice', price: 50, spicyLevel: 1 },
  { id: 2, name: 'ก๋วยเตี๋ยวต้มยำ', shop: 'ก๋วยเตี๋ยวป้าสม', category: 'noodle', price: 45, spicyLevel: 3 },
  { id: 3, name: 'ชาเย็น', shop: 'ร้านกาแฟต้นไม้', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 4, name: 'ข้าวผัดกุ้ง', shop: 'ครัวแม่', category: 'rice', price: 60, spicyLevel: 2 },
  { id: 5, name: 'บัวลอยเผือก', shop: 'หวานเย็นบ้านเรา', category: 'dessert', price: 40, spicyLevel: 0 },
  { id: 6, name: 'ราดหน้าไก่', shop: 'ร้านเจ๊นิด', category: 'noodle', price: 55, spicyLevel: 1 },
  { id: 7, name: 'น้ำส้มคั้น', shop: 'ร้านกาแฟต้นไม้', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 8, name: 'ข้าวกระเพราหมูสับ', shop: 'ครัวแม่', category: 'rice', price: 50, spicyLevel: 4 },
  { id: 9, name: 'ก๋วยจั๊บ', shop: 'ก๋วยเตี๋ยวป้าสม', category: 'noodle', price: 50, spicyLevel: 2 },
  { id: 10, name: 'ไอศกรีมมะพร้าว', shop: 'หวานเย็นบ้านเรา', category: 'dessert', price: 45, spicyLevel: 0 },
];
