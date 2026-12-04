import { useEffect, useState } from 'react';

const KEY = 'frsis.delivery';
const BATAS_JAM = 12;

interface Data { tgl: string; bawa: number; sisa: number; target: number; tercapai: number | null }

const hari = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const kosong = (target = 80): Data => ({ tgl: hari(new Date()), bawa: 0, sisa: 0, target, tercapai: null });

function muat(): Data {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Data | null;
    if (d) return d.tgl === hari(new Date()) ? d : kosong(d.target);
  } catch { /* penyimpanan tidak tersedia */ }
  return kosong();
}

// Jumlah paket minimal yang harus terkirim agar target tercapai.
const perlu = (d: Data) => Math.ceil((d.bawa * d.target) / 100);

// Catat kapan target pertama kali tercapai; batalkan jika angkanya dikoreksi turun.
function tandai(d: Data): Data {
  const ok = d.bawa > 0 && d.target > 0 && d.bawa - d.sisa >= perlu(d);
  return { ...d, tercapai: ok ? d.tercapai ?? Date.now() : null };
}

const angka = (v: string, max = 9999) => Math.min(max, Math.max(0, Math.floor(Number(v) || 0)));
const jam = (t: number | Date) => new Date(t).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

export function Delivery() {
  const [data, setData] = useState<Data>(muat);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date());
      setData((d) => (d.tgl === hari(new Date()) ? d : kosong(d.target)));
    }, 15000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* abaikan */ }
  }, [data]);

  const ubah = (patch: Partial<Data>) => {
    setNow(new Date());
    setData((d) => {
      const n = { ...d, ...patch };
      // Selama sisa belum diisi terpisah, sisa mengikuti jumlah bawaan.
      if (patch.bawa !== undefined && d.sisa === d.bawa) n.sisa = n.bawa;
      n.sisa = Math.min(n.sisa, n.bawa);
      return tandai(n);
    });
  };

  const { bawa, sisa, target, tercapai } = data;
  const terkirim = bawa - sisa;
  const persen = bawa ? Math.round((terkirim / bawa) * 1000) / 10 : 0;
  const kurang = Math.max(0, perlu(data) - terkirim);
  const batas = new Date(now); batas.setHours(BATAS_JAM, 0, 0, 0);
  const menit = Math.ceil((batas.getTime() - now.getTime()) / 60000);

  let status = 'Isi jumlah paket yang dibawa.';
  let kelas = '';
  if (bawa && target) {
    if (tercapai !== null && tercapai < batas.getTime()) {
      status = `Target tercapai pukul ${jam(tercapai)}.`; kelas = 'ok';
    } else if (menit > 0) {
      const sisaWaktu = `${Math.floor(menit / 60)} jam ${menit % 60} menit`;
      const laju = menit >= 60 ? ` (sekitar ${Math.ceil(kurang / (menit / 60))} paket per jam)` : '';
      status = `Kurang ${kurang} paket dalam ${sisaWaktu}${laju}.`;
    } else if (tercapai !== null) {
      status = `Target tercapai pukul ${jam(tercapai)}, lewat jam ${BATAS_JAM}.`; kelas = 'ex';
    } else {
      status = `Lewat jam ${BATAS_JAM}, target belum tercapai. Kurang ${kurang} paket.`; kelas = 'bad';
    }
  }

  const input = (id: 'bawa' | 'sisa' | 'target', label: string, max?: number) => (
    <div className="field">
      <label htmlFor={`d-${id}`}>{label}</label>
      <input id={`d-${id}`} type="number" inputMode="numeric" min={0} value={data[id] || (id === 'sisa' && bawa ? 0 : '')}
        onChange={(e) => ubah({ [id]: angka(e.target.value, max) })} />
    </div>
  );

  return (
    <section className="bk delivery" aria-label="Delivery hari ini">
      <div className="rt2"><b>Delivery hari ini</b><b id="d-persen">{persen}%</b></div>
      <span className="rbar"><i style={{ width: `${persen}%` }} /></span>
      <span>{terkirim} terkirim dari {bawa}, sisa {sisa}</span>
      <div className="d-grid">{input('bawa', 'Bawa')}{input('sisa', 'Sisa')}{input('target', 'Target %', 100)}</div>
      <span id="d-status" className={`chip ${kelas}`} role="status">{status}</span>
      <div className="photo-btns">
        <button type="button" className="btn small" disabled={!sisa} onClick={() => ubah({ sisa: sisa - 1 })}>+1 terkirim</button>
        <button type="button" className="btn small" disabled={!terkirim} onClick={() => ubah({ sisa: sisa + 1 })}>Batalkan 1</button>
      </div>
    </section>
  );
}
