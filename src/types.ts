export interface Video {
  id: string;
  title: string;
  date: string; // Format: 'YYYY-MM-DD'
  bilibiliUrl: string; // Bilibili URL link
  coverUrl: string; // Cover thumbnail image URL
  description?: string;
}

export interface MonthData {
  year: number;
  month: number; // 0-indexed (0 = Jan, 11 = Dec)
  name: string; // e.g., 'JAN', 'FEB', 'APR'
}
