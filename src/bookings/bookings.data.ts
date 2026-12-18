export type Booking = {
  id: number;
  room: 'R301' | 'R302' | 'R401' | 'R402';
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-08', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'พิมพ์ใจ รุ่งเรือง', date: '2026-12-08', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'อนันต์ ศรีสุข', date: '2026-12-09', startHour: 10, hours: 1 },
  { id: 4, room: 'R402', bookedBy: 'กานดา วัฒนะ', date: '2026-12-09', startHour: 14, hours: 4 },
  { id: 5, room: 'R301', bookedBy: 'วิภา อินทร์ทอง', date: '2026-12-10', startHour: 8, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'ธนพัฒน์ มีสุข', date: '2026-12-10', startHour: 16, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'สมชาย ใจดี', date: '2026-12-11', startHour: 11, hours: 3 },
  { id: 8, room: 'R402', bookedBy: 'นันทิยา ศิลธรรม', date: '2026-12-11', startHour: 15, hours: 1 },
  { id: 9, room: 'R301', bookedBy: 'กิตติพงศ์ แสงทอง', date: '2026-12-12', startHour: 12, hours: 4 },
  { id: 10, room: 'R302', bookedBy: 'พิมพ์ใจ รุ่งเรือง', date: '2026-12-12', startHour: 18, hours: 1 },
];
