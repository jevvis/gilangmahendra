'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import * as d from '@/lib/data'

type Lang = 'id' | 'en'
type T = (v: d.L) => string

const img = (n: string) => `/galeri/${n}.jpg`
const tunda = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
const NAV: [string, d.L][] = [['beranda', d.ui.home], ['tentang', d.ui.about], ['pendidikan', d.ui.edu], ['pengalaman', d.ui.work], ['organisasi', d.ui.org], ['prestasi', d.ui.award], ['keahlian', d.ui.skills], ['kontak', d.ui.contact]]

function Bagian({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`bagian ${className}`}>
      <div className="isi">{children}</div>
    </section>
  )
}

function Judul({ kecil, children }: { kecil: string; children: ReactNode }) {
  return (
    <header className="judul muncul">
      <p>{kecil}</p>
      <h2>{children}</h2>
    </header>
  )
}

const Poin = ({ t, list }: { t: T; list: d.L[] }) => <ul className="poin">{list.map((p) => <li key={p.en}>{t(p)}</li>)}</ul>

function Halaman({ t }: { t: T }) {
  return (
    <>
      <Bagian id="beranda" className="beranda">
        <div className="sampul">
          <p className="peran muncul">{t(d.profile.role)}</p>
          <h1 className="muncul" style={tunda(80)}><span>{d.profile.year}</span>{t(d.ui.folio)}</h1>
          <p className="nama muncul" style={tunda(160)}>{d.profile.name}</p>
          <p className="tombol muncul" style={tunda(240)}>
            <a className="utama" href="#pengalaman">{t(d.ui.see)} →</a>
            <a href={d.profile.cv} download>{t(d.ui.cv)} ↓</a>
          </p>
          <ul className="fakta">{d.facts.map((f, i) => <li key={f.en} className="muncul" style={tunda(320 + i * 110)}>{t(f)}</li>)}</ul>
        </div>
        <figure className="orang muncul" style={tunda(160)}>
          <i className="lingkar" aria-hidden="true" />
          <img src="/profil.png" alt={d.profile.name} />
          <span className="tempel" aria-hidden="true">{t(d.ui.say)}</span>
        </figure>
      </Bagian>

      <Bagian id="tentang" className="tentang">
        <Judul kecil="About">{t(d.ui.aboutTitle)}</Judul>
        <div className="dua">
          <figure className="bingkai muncul"><img src={img('bangkok')} alt={d.profile.name} /></figure>
          <div>
            <div className="kepala-diri muncul">
              <img src={img('formal')} alt={d.profile.name} />
              <h3>{d.profile.name}</h3>
            </div>
            <p className="bio muncul">{t(d.bio)}</p>
            <p className="bio tujuan muncul">{t(d.goal)}</p>
            <h4 className="muncul">{t(d.ui.details)}</h4>
            <dl className="rinci muncul">
              <div><dt>{t(d.ui.lCampus)}</dt><dd>BINUS University</dd></div>
              <div><dt>{t(d.ui.lGpa)}</dt><dd>{t(d.education[0].score.value)} / 4</dd></div>
              <div><dt>{t(d.ui.lCity)}</dt><dd>{t(d.profile.city)}</dd></div>
              <div><dt>Email</dt><dd>{d.profile.email}</dd></div>
            </dl>
          </div>
        </div>
      </Bagian>

      <div className="jalan" aria-hidden="true">
        <p>{d.tickers.map((x) => t(x)).concat(d.tickers.map((x) => t(x)), d.tickers.map((x) => t(x))).join('  ✳  ')}</p>
      </div>

      <Bagian id="pendidikan">
        <Judul kecil="Education">{t(d.ui.eduTitle)}</Judul>
        <div className="sekolah">
          {d.education.map((e, i) => (
            <article key={e.at} className="kartu muncul" style={tunda(i * 140)}>
              <p className="angka"><b>{t(e.score.value)}</b><span>{t(e.score.label)}</span></p>
              <h3>{e.at}</h3>
              <p className="waktu">{t(e.what)} · {t(e.when)}</p>
              <p>{t(e.note)}</p>
            </article>
          ))}
        </div>
      </Bagian>

      <Bagian id="daftar">
        <Judul kecil="Portfolio">{t(d.ui.toc)}</Judul>
        <ul className="folder">
          {d.toc.map((f, i) => (
            <li key={f.id} className="muncul" style={tunda(i * 110)}>
              <a href={`#${f.id}`}><b>{t(f.t)}</b></a>
            </li>
          ))}
        </ul>
      </Bagian>

      <Bagian id="pengalaman" className="pengalaman">
        <Judul kecil="Experience">{t(d.ui.workTitle)}</Judul>
        <figure className="foto-lebar muncul"><img src={img(d.work.photo)} alt={t(d.work.role)} /></figure>
        <div className="dua kerja">
          <div className="muncul">
            <h3>{t(d.work.role)}</h3>
            <p className="waktu">{d.work.at} · {t(d.work.when)}</p>
            <p className="hitung">{d.work.numbers.map((n) => <span key={n.n}><b>{n.n}</b>{t(n.t)}</span>)}</p>
          </div>
          <div className="muncul" style={tunda(120)}><Poin t={t} list={d.work.points} /></div>
        </div>
      </Bagian>

      <Bagian id="organisasi" className="organisasi">
        <Judul kecil="Organization">{t(d.ui.orgTitle)}</Judul>
        <div className="berfoto">
          {d.orgs.filter((o) => o.photo).map((o, i) => (
            <article key={o.name} className="kartu muncul" style={tunda(i * 140)}>
              <img src={img(o.photo)} alt={o.name} />
              <h3>{o.name}</h3>
              <p className="waktu">{t(o.role)}{o.when ? ` · ${t(o.when)}` : ''}</p>
              <Poin t={t} list={o.points} />
            </article>
          ))}
        </div>
        <div className="tanpa-foto">
          {d.orgs.filter((o) => !o.photo).map((o, i) => (
            <article key={o.name} className="kartu muncul" style={tunda(i * 120)}>
              <h3>{o.name}</h3>
              <p className="waktu">{t(o.role)}{o.when ? ` · ${t(o.when)}` : ''}</p>
              <Poin t={t} list={o.points} />
            </article>
          ))}
        </div>
      </Bagian>

      <Bagian id="dokumentasi" className="dokumentasi">
        <Judul kecil="Moments">{t(d.ui.galleryTitle)}</Judul>
        <ul className="galeri">
          {d.gallery.map((g, i) => (
            <li key={g.img} className="muncul" style={tunda((i % 5) * 90)}>
              <figure><img src={img(g.img)} alt={t(g.t)} /><figcaption>{t(g.t)}</figcaption></figure>
            </li>
          ))}
        </ul>
      </Bagian>

      <Bagian id="prestasi" className="prestasi">
        <Judul kecil="Achievements">{t(d.ui.awardTitle)}</Judul>
        <ol className="juara">
          {d.achievements.map((a, i) => <li key={a.en} className="muncul" style={tunda(i * 110)}><i aria-hidden="true">★</i>{t(a)}</li>)}
        </ol>
        <div className="dua-kartu">
          <article className="kartu muncul"><h3>{t(d.ui.training)}</h3><Poin t={t} list={d.trainings} /></article>
          <article className="kartu muncul" style={tunda(120)}><h3>{t(d.ui.volunteer)}</h3><Poin t={t} list={d.volunteers} /></article>
        </div>
      </Bagian>

      <Bagian id="sertifikat" className="sertifikat">
        <Judul kecil="Certificates">{t(d.ui.certTitle)}</Judul>
        <ul className="sert">
          {d.certificates.map((c, i) => (
            <li key={c.img} className="muncul" style={tunda(i * 110)}>
              <a href={img(c.img)} target="_blank" rel="noreferrer" title={t(d.ui.open)}>
                <img src={img(c.img)} alt={t(c.t)} /><b>{t(c.t)}</b><span>{t(c.by)}</span>
              </a>
            </li>
          ))}
        </ul>
      </Bagian>

      <Bagian id="keahlian" className="keahlian">
        <Judul kecil="Skills">{t(d.ui.skillTitle)}</Judul>
        <div className="dua-kartu">
          <article className="kartu muncul"><h3>{t(d.ui.technical)}</h3><ul className="chip">{d.technical.map((s) => <li key={s}>{s}</li>)}</ul></article>
          <article className="kartu muncul" style={tunda(120)}>
            <h3>{t(d.ui.personal)}</h3><ul className="chip">{d.personal.map((s) => <li key={s}>{s}</li>)}</ul>
            <h4>{t(d.ui.software)}</h4><ul className="chip">{d.software.map(([n, ikon]) => <li key={n}>{ikon && <img src={ikon} alt="" />}{n}</li>)}</ul>
            <h4>{t(d.ui.language)}</h4><ul className="chip">{d.languages.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
          </article>
        </div>
      </Bagian>

      <Bagian id="kontak" className="kontak">
        <div className="ajak muncul">
          <h2>{t(d.ui.connect)}</h2>
          <p>{t(d.ui.invite)}</p>
          <ul className="kartu-kontak">
            <li><a href={`mailto:${d.profile.email}`}><img src="/ikon/gmail.svg" alt="" /><span><small>Email</small>{d.profile.email}</span></a></li>
            <li><a href={d.profile.linkedin} target="_blank" rel="noreferrer"><i aria-hidden="true">↗</i><span><small>LinkedIn</small>Gilang Mahendra</span></a></li>
            <li><a className="unduh" href={d.profile.cv} download><i aria-hidden="true">↓</i><span><small>CV · PDF</small>{t(d.ui.cv)}</span></a></li>
          </ul>
        </div>
      </Bagian>
    </>
  )
}

/** pembuka: gelembung obrolan menyapa, lalu membesar memenuhi layar dan menghilang */
function Pembuka({ t, tutup }: { t: T; tutup: () => void }) {
  return (
    <div className="pembuka" onClick={tutup} aria-hidden="true">
      <div className="gelembung">
        <p className="ketik"><i /><i /><i /></p>
        <p className="sapa">{t(d.ui.hello)} <b>{d.profile.nick}</b></p>
      </div>
      <p className="balas">{t(d.ui.say)}</p>
    </div>
  )
}

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('id')
  const [muat, setMuat] = useState(true)
  const [aktif, setAktif] = useState('beranda')
  const [menu, setMenu] = useState(false)
  const t: T = (v) => v[lang]

  useEffect(() => {
    if (localStorage.getItem('lang') === 'en') setLang('en')
  }, [])

  // gerak: unsur .muncul dianimasikan saat terlihat; menu menandai bagian aktif
  useEffect(() => {
    const html = document.documentElement
    const paksa = new URLSearchParams(location.search).has('intro')
    if (!paksa && (window.scrollY > 40 || location.hash)) setMuat(false)
    html.classList.add('gerak')
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('tampak'); io.unobserve(e.target) } }), { threshold: 0.12 })
    document.querySelectorAll('.muncul').forEach((el) => io.observe(el))
    const gulir = () => {
      let kini = 'beranda'
      for (const [id] of NAV) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) kini = id
      }
      setAktif(kini)
    }
    window.addEventListener('scroll', gulir, { passive: true })
    gulir()
    return () => { io.disconnect(); window.removeEventListener('scroll', gulir); html.classList.remove('gerak') }
  }, [])

  useEffect(() => {
    if (!muat) return
    const w = setTimeout(() => setMuat(false), 2900)
    return () => clearTimeout(w)
  }, [muat])

  const gantiBahasa = () => { const n = lang === 'id' ? 'en' : 'id'; setLang(n); localStorage.setItem('lang', n); document.documentElement.lang = n }
  return (
    <>
      {muat && <Pembuka t={t} tutup={() => setMuat(false)} />}
      <header className="menu">
        <a href="#beranda" className="merek">{d.profile.nick}.</a>
        <nav className={menu ? 'buka' : ''}>
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} className={aktif === id ? 'aktif' : ''} onClick={() => setMenu(false)}>{t(l)}</a>)}
        </nav>
        <button type="button" onClick={gantiBahasa} aria-label="Ganti bahasa / Switch language">{lang === 'id' ? 'EN' : 'ID'}</button>
        <a className="pdf" href={`/Portofolio-Gilang-Mahendra-${lang.toUpperCase()}.pdf`} download title={t(d.ui.pdf)} aria-label={t(d.ui.pdf)}>PDF</a>
        <button type="button" className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>≡</button>
      </header>
      <main className={muat ? 'tahan' : ''}>
        <Halaman t={t} />
        <footer>
          <p className="tutup-nama">{d.profile.nick}.</p>
          <p>{d.profile.name} · {t(d.profile.role)} · {d.profile.year}</p>
          <a href="#beranda">{t(d.ui.up)} ↑</a>
        </footer>
      </main>
    </>
  )
}
