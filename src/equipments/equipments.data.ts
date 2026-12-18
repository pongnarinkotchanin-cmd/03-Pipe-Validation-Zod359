export type Equipment = {
  id: number;
  name: string;
  category: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง DSLR Canon', category: 'camera', status: 'available', pricePerDay: 500, year: 2565 },
  { id: 2, name: 'โน้ตบุ๊ก Dell Latitude', category: 'laptop', status: 'available', pricePerDay: 450, year: 2566 },
  { id: 3, name: 'เซนเซอร์อุณหภูมิ', category: 'sensor', status: 'borrowed', pricePerDay: 150, year: 2564 },
  { id: 4, name: 'โปรเจกเตอร์ Epson', category: 'projector', status: 'available', pricePerDay: 600, year: 2567 },
  { id: 5, name: 'กล้องมิเรอร์เลส Sony', category: 'camera', status: 'repair', pricePerDay: 0, year: 2566 },
  { id: 6, name: 'โน้ตบุ๊ก Lenovo ThinkPad', category: 'laptop', status: 'borrowed', pricePerDay: 480, year: 2568 },
  { id: 7, name: 'เซนเซอร์วัดความชื้น', category: 'sensor', status: 'available', pricePerDay: 180, year: 2567 },
  { id: 8, name: 'โปรเจกเตอร์ BenQ', category: 'projector', status: 'borrowed', pricePerDay: 620, year: 2565 },
  { id: 9, name: 'กล้องวิดีโอ Panasonic', category: 'camera', status: 'available', pricePerDay: 700, year: 2568 },
  { id: 10, name: 'เซนเซอร์ตรวจจับการเคลื่อนไหว', category: 'sensor', status: 'repair', pricePerDay: 0, year: 2569 },
];
