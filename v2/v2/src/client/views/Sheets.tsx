const SKINS = [
  ['profesional', 'Profesional', 'Bersih dan tenang, huruf modern.'],
  ['pixel', 'Pixel', 'Gaya game 8-bit, hijau Game Boy.'],
] as const;

const Close = () => <button className="btn block" type="button" data-act="close">Tutup</button>;

export function TemaSheet({ skin }: { skin: string }) {
  return (
    <>
      <h2>Tema tampilan</h2>
      <p className="sub">Pilih gaya yang nyaman. Pilihan diingat di perangkat ini.</p>
      {SKINS.map(([id, name, desc]) => (
        <button key={id} type="button" className="btn skinopt" data-act="skin" data-v={id} aria-pressed={skin === id}>
          {name}<span>{desc}</span>
        </button>
      ))}
      <Close />
    </>
  );
}

export function ChangelogSheet({ entries }: { entries: { tgl: string; isi: string[] }[] }) {
  return (
    <>
      <h2>Changelog</h2>
      <p className="sub">Riwayat perubahan FRSIS, terbaru di atas.</p>
      {entries.map((c) => (
        <div key={c.tgl} className="bk">
          <b>{c.tgl}</b>
          <ul className="cl">{c.isi.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
      <Close />
    </>
  );
}
