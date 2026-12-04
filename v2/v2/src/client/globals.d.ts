// API yang disediakan lingkungan atau dimuat dari CDN saat diperlukan.
interface Window { claude?: { use(name: string): Promise<any> }; XLSX?: any }
