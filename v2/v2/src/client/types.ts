export interface Place {
  id: string; nama: string; alamat: string; area?: string; ciri?: string; patokan?: string;
  arah?: string; telp?: string; maps?: string; catatan?: string; foto?: string[];
  tags?: string[]; dari?: string; sampai?: string; kunjungan?: number; lastVisit?: number;
  updated?: number; sample?: boolean;
}
export interface RuteItem { id: string; s: string; [extra: string]: any }
export interface Rute { date: string; items: RuteItem[] }
export interface Riwayat { date: string; total: number; done: number; skip: number; alasan: any; live?: boolean | number }
export interface AppState {
  places: Place[]; area: string; q: string; loaded: boolean;
  draft: { foto: string[] } | null; memoryOnly: boolean; rute: Rute; riwayat: Riwayat[];
}
export interface ImpRow {
  nama: string; alamat: string; telp: string; area: string; catatan: string; foto: string[];
  valid?: boolean; status?: 'baru' | 'ada' | 'kurang'; include?: boolean;
}
export interface Imp {
  mode: string; rows?: ImpRow[]; headers?: string[]; body?: any[][]; map?: Record<string, number>;
}
export interface TgConfig {
  token: string; on: boolean; chat: number | null; code: string; channel: number | null;
  chName: string; ccode: string; offset: number; last: Record<string, any>; log: any[];
  bot: string; pending?: Record<string, { ids: string[]; t: number }>;
}
