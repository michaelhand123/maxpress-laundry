import { useState } from 'react'

const C = {
  nama: 'MaXpress Coin Laundry Gor',
  jam: '07.00 – 21.00',
  wa: '6281116631923',
  telp: '+62 811-1663-1923',
  ig: 'https://www.instagram.com/maxpresscoinlaundry_gor?jplx=Y2pvMHhmNndsbGV1',
  alamat: 'Jl. A. Damyati No.32, RT.004/RW.003, Sukarasa, Kec. Tangerang, Kota Tangerang, Banten 15111',
  maps: 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('MaXpress Coin Laundry Jl. A. Damyati No.32 Sukarasa Tangerang'),
}

const layanan = [
  { id: 'cs', n: 'Cuci saja', d: '', p: 10000, u: '5 kg' },
  { id: 'ck', n: 'Cuci kering', d: 'Tanpa parfum dan packing', p: 25000, u: '5 kg' },
  { id: 'ks', n: 'Keringin saja', d: '', p: 15000, u: '5 kg' },
  { id: 'cl', n: 'Cuci kering lipat', d: 'Parfum & packing', p: 30000, u: '5 kg' },
  { id: 'cse', n: 'Cuci kering setrika', d: 'Parfum & packing', p: 40000, u: '5 kg' },
  { id: 'ss', n: 'Setrika saja', d: '', p: 35000, u: '5 kg' },
  { id: 'bk', n: 'Bed cover kecil', d: '', p: 25000, u: 'buah', fixed: true },
  { id: 'bb', n: 'Bed cover besar', d: '', p: 35000, u: 'buah', fixed: true },
]

const keunggulan = [
  { t: 'Cepat', d: 'Cuci, cuci kering & keringin selesai 90 menit. Setrika 3 jam.', i: 'clock' },
  { t: 'Bersih', d: 'Dicuci dengan mesin Maytag Commercial Laundry.', i: 'sparkle' },
  { t: 'Higienis', d: 'Keluar wangi, rapi, dan siap pakai.', i: 'shield' },
  { t: 'Tidak dicampur', d: 'Setiap cucian diproses sendiri, tidak dicampur dengan punya orang lain.', i: 'layers' },
]

const langkah = [
  ['Antar cucian', 'Bawa sendiri cucian ke toko kami. Kami tidak melayani antar jemput.'],
  ['Pilih layanan', 'Cuci saja, cuci kering, lipat, atau setrika sesuai kebutuhan.'],
  ['Kami proses', 'Dicuci terpisah, tidak dicampur. Selesai 90 menit, atau 3 jam untuk setrika.'],
  ['Ambil bersih', 'Ambil cucian yang wangi, rapi, dan siap pakai.'],
]

const rp = (x) => 'Rp' + x.toLocaleString('id-ID')

const waLink = `https://wa.me/${C.wa}?text=${encodeURIComponent('Halo MaXpress Coin Laundry, saya mau tanya layanan laundry.')}`

/* ---------- Ikon ---------- */
const Icon = ({ name }) => {
  const p = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  switch (name) {
    case 'clock': return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
    case 'sparkle': return <svg {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 17l.7 1.6L21 19l-1.3.5L19 21l-.6-1.5L17 19l1.4-.4z" /></svg>
    case 'shield': return <svg {...p}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
    case 'layers': return <svg {...p}><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></svg>
    case 'arrow': return <svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    case 'pin': return <svg {...p}><path d="M12 21s-7-7.2-7-12a7 7 0 0114 0c0 4.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
    case 'phone': return <svg {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg>
    case 'info': return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
    case 'ig': return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
    default: return null
  }
}

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

/* ---------- Bagian ---------- */
function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#atas" aria-label="MaXpress Coin Laundry, ke atas halaman">
          <img src="/logo.png" alt="" />
          <span className="brand-text">
            <span className="brand-name">Ma<b>X</b>press</span>
            <span className="brand-sub">Coin Laundry</span>
          </span>
        </a>
        <nav aria-label="Menu utama">
          <a href="#harga">Harga</a>
          <a href="#hitung">Hitung biaya</a>
          <a href="#cara">Cara kerja</a>
          <a href="#galeri">Galeri</a>
          <a href="#info">Lokasi</a>
        </nav>
        <a className="btn btn-primary nav-cta" href={waLink} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Chat WhatsApp
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <div className="hero" id="atas">
      <div className="wrap">
        <div className="hero-copy">
          <span className="eyebrow"><span className="dot" /> Buka setiap hari · {C.jam}</span>
          <h1>Laundry full service, <span className="hl">beres tanpa ribet.</span></h1>
          <p>
            Cuci, kering, lipat, hingga setrika di mesin Maytag Commercial Laundry.
            Setiap cucian diproses sendiri, tidak dicampur dengan punya orang lain.
          </p>
          <div className="cta">
            <a className="btn btn-primary" href="#harga">Lihat daftar harga <Icon name="arrow" /></a>
            <a className="btn btn-ghost" href="#hitung">Hitung biaya</a>
          </div>
          <dl className="stats">
            <div><dt>90 menit</dt><dd>Cuci, cuci kering &amp; keringin</dd></div>
            <div><dt>Rp10rb</dt><dd>Mulai per 5 kg</dd></div>
            <div><dt>Maytag</dt><dd>Mesin komersial</dd></div>
          </dl>
        </div>
        <div className="hero-media">
          <img src="/foto-mesin.png" alt="Deretan mesin cuci dan pengering Maytag di dalam gerai" />
          <div className="float-card">
            <div className="fc-item">
              <span className="fc-icon"><Icon name="clock" /></span>
              <div>
                <b>90 menit selesai</b>
                <small>Khusus cuci, cuci kering &amp; keringin</small>
              </div>
            </div>
            <div className="fc-item fc-side">
              <b>3 jam</b>
              <small>Layanan setrika</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionHead({ tag, title, sub }) {
  return (
    <div className="head">
      <span className="tag">{tag}</span>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  )
}

function Keunggulan() {
  return (
    <section className="tinted">
      <div className="wrap">
        <SectionHead tag="Kenapa kami" title="Empat hal yang kami jaga" sub="Di setiap cucian yang masuk ke gerai kami." />
        <div className="features">
          {keunggulan.map((k) => (
            <div className="card feature" key={k.t}>
              <span className="ic"><Icon name={k.i} /></span>
              <h3>{k.t}</h3>
              <p>{k.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Harga() {
  return (
    <section id="harga">
      <div className="wrap">
        <SectionHead tag="Daftar harga" title="Harga layanan" sub="Harga per 5 kg untuk cucian kiloan, per buah untuk bed cover." />
        <div className="prices">
          {layanan.map((l) => (
            <div className="price" key={l.id}>
              <div className="pn">{l.n}</div>
              {l.d && <div className="pd">{l.d}</div>}
              <div className="pp">{rp(l.p)}<small> / {l.u}</small></div>
            </div>
          ))}
        </div>
        <div className="notes">
          <span><Icon name="clock" /> Layanan setrika selesai 3 jam</span>
          <span><Icon name="info" /> Tidak menerima antar jemput</span>
        </div>
      </div>
    </section>
  )
}

function Hitung() {
  const [id, setId] = useState('cl')
  const [kg, setKg] = useState(5)
  const l = layanan.find((x) => x.id === id)
  const jumlah = Math.max(1, Math.round(Number(kg) || 0))
  const unit = Math.max(1, Math.ceil((Number(kg) || 0) / 5))
  const total = l.fixed ? l.p * jumlah : l.p * unit

  return (
    <section id="hitung" className="tinted">
      <div className="wrap">
        <SectionHead tag="Kalkulator" title="Hitung perkiraan biaya" sub="Dihitung per kelipatan 5 kg. Total pasti ditentukan saat cucian ditimbang di kasir." />
        <div className="calc">
          <div className="card form">
            <label htmlFor="lay">Layanan</label>
            <select id="lay" value={id} onChange={(e) => setId(e.target.value)}>
              {layanan.map((x) => (
                <option key={x.id} value={x.id}>{x.n} ({rp(x.p)})</option>
              ))}
            </select>
            <label htmlFor="kg">{l.fixed ? 'Jumlah bed cover' : 'Berat cucian (kg)'}</label>
            <input
              id="kg"
              type="number"
              inputMode="decimal"
              min={1}
              step={l.fixed ? 1 : 0.5}
              value={kg}
              onChange={(e) => setKg(e.target.value)}
            />
          </div>
          <div className="card result">
            <span className="r-label">Perkiraan total</span>
            <div className="total" aria-live="polite">{rp(total)}</div>
            <div className="r-meta">
              <span>{l.n}</span>
              <span>{l.fixed ? `${jumlah} buah` : `${unit} × 5 kg`}</span>
            </div>
            <a className="btn btn-light" href={waLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Tanya via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Cara() {
  return (
    <section id="cara">
      <div className="wrap">
        <SectionHead tag="Cara kerja" title="Empat langkah, cucian beres" sub="Dari cucian kotor sampai siap masuk lemari." />
        <ol className="steps">
          {langkah.map(([judul, isi], i) => (
            <li className="card step" key={judul}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{judul}</h3>
              <p>{isi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Galeri() {
  const foto = [
    { src: '/foto-gerai.png', alt: 'Tampak depan gerai MaXpress Coin Laundry', cap: 'Tampak depan toko' },
    { src: '/foto-mesin.png', alt: 'Mesin cuci dan pengering Maytag di dalam gerai', cap: 'Mesin Maytag Commercial Laundry' },
  ]
  return (
    <section id="galeri" className="tinted">
      <div className="wrap">
        <SectionHead tag="Galeri" title="Lihat laundry kami" sub="Mesin Maytag yang kami pakai dan gerai tempat Anda bisa datang." />
        <div className="galeri">
          {foto.map((f) => (
            <figure key={f.src}>
              <img src={f.src} alt={f.alt} loading="lazy" />
              <figcaption>{f.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Info() {
  return (
    <section id="info">
      <div className="wrap">
        <SectionHead tag="Lokasi & jam buka" title="Datang langsung ke gerai" />
        <div className="info">
          <div className="card hours">
            <span className="r-label">Jam buka</span>
            <div className="big">{C.jam}</div>
            <p>Buka setiap hari. Laundry full service only.</p>
            <div className="alert">
              <Icon name="info" />
              <span>Tutup pada <b>20 & 21 Januari 2027</b>.</span>
            </div>
          </div>
          <div className="card contact">
            <span className="r-label">Alamat & kontak</span>
            <a className="contact-row" href={C.maps} target="_blank" rel="noopener noreferrer">
              <span className="ci"><Icon name="pin" /></span>
              <span>{C.alamat}</span>
            </a>
            <a className="contact-row" href={waLink} target="_blank" rel="noopener noreferrer">
              <span className="ci"><Icon name="phone" /></span>
              <span>{C.telp}</span>
            </a>
            <div className="social">
              <a className="btn btn-primary" href={waLink} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> WhatsApp
              </a>
              <a className="btn btn-ghost" href={C.ig} target="_blank" rel="noopener noreferrer">
                <Icon name="ig" /> Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-brand">
          <img src="/logo.png" alt="Logo MaXpress Coin Laundry" />
          <div>
            <b>{C.nama}</b>
            <span>Cepat · Bersih · Higienis · Tidak dicampur</span>
          </div>
        </div>
        <nav className="f-links" aria-label="Menu footer">
          <a href="#harga">Harga</a>
          <a href="#hitung">Hitung biaya</a>
          <a href="#cara">Cara kerja</a>
          <a href="#galeri">Galeri</a>
          <a href="#info">Lokasi</a>
        </nav>
      </div>
      <div className="wrap copyright">
        © 2026 MaXpress Laundry · Mesin Maytag Commercial Laundry · Developed by Mori
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Keunggulan />
        <Harga />
        <Hitung />
        <Cara />
        <Galeri />
        <Info />
      </main>
      <Footer />
      <a className="wa-float" href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat via WhatsApp">
        <WhatsAppIcon />
      </a>
    </>
  )
}
