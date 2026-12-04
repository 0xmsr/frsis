import type { Place } from '../types';
import { House } from './House';

export function AreaTabs({ counts, total, active }: { counts: Record<string, number>; total: number; active: string }) {
  const names = Object.keys(counts).sort();
  if (!names.length) return null;
  const tab = (name: string, n: number) => (
    <button key={name} type="button" className="tab" data-act="area" data-area={name} aria-pressed={active === name}>
      {name}<span className="n">{n}</span>
    </button>
  );
  return <>{tab('Semua', total)}{names.map((n) => tab(n, counts[n]))}</>;
}

export function SampleBanner({ count }: { count: number }) {
  if (!count) return null;
  return (
    <div className="banner">
      <span>{count} alamat contoh. Hapus setelah paham cara pakainya.</span>
      <button type="button" data-act="clearsamples">Hapus contoh</button>
    </div>
  );
}

function PlaceCard({ p, jam }: { p: Place; jam: string }) {
  const patokan = (p.patokan ?? '').split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 2);
  const foto = p.foto ?? [];
  return (
    <button type="button" className="card" data-act="open" data-id={p.id}>
      <span className="thumb">{foto.length ? <img src={foto[0]} alt={`Foto rumah ${p.nama}`} /> : <House />}</span>
      <span className="cbody">
        {p.area && <span className="eyebrow">{p.area}</span>}
        <h3>{p.nama}</h3>
        <span className="addr">{p.alamat}</span>
        {p.ciri && <span className="ciri">{p.ciri}</span>}
        <span className="row">
          {patokan.map((x, i) => <span key={i} className="chip lm">{x}</span>)}
          {jam && <span className="chip ph">Jam {jam}</span>}
          {(p.tags ?? []).slice(0, 3).map((t) => <span key={t} className="chip ex">{t}</span>)}
          {foto.length > 1 && <span className="chip ph">{foto.length} foto</span>}
          {p.sample && <span className="chip ex">Contoh</span>}
        </span>
      </span>
    </button>
  );
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty">
      <span className="empty-ic"><House /></span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

interface ListProps { loaded: boolean; total: number; rows: Place[]; winText: (p: Place) => string }

export function PlaceList({ loaded, total, rows, winText }: ListProps) {
  if (!loaded) return <div className="empty"><p>Memuat alamat tersimpan…</p></div>;
  if (!rows.length) {
    return total
      ? <Empty title="Tidak ketemu" text="Coba kata lain, misalnya nama jalan, warung, atau ciri rumah." />
      : <Empty title="Belum ada alamat" text={'Simpan alamat yang sulit dicari: foto rumah, patokan, dan langkah arah. Ketuk "Tambah alamat" untuk mulai.'} />;
  }
  return <>{rows.map((p) => <PlaceCard key={p.id} p={p} jam={winText(p)} />)}</>;
}
