"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import SocialLinks from "../../components/SocialLinks";
import BreakingNewsTicker from "../../components/BreakingNewsTicker";

const KATEGORI = [
  "BERANDA",
  "NASIONAL",
  "POLITIK",
  "HUKUM",
  "SOSIAL",
  "EKONOMI",
  "DAERAH",
  "OPINI",
  "PENDIDIKAN",
  "LINGKUNGAN",
  "WISATA",
] as const;

const BERITA = [
  {
    slug: "contoh-berita-utama",
    kategori: "LINGKUNGAN",
    judul: "DALOHA.com: Mengawal Pendidikan, Lingkungan, dan Wisata Maluku Utara",
    ringkasan:
      "Liputan pengelolaan pesisir, literasi sekolah, dan penguatan potensi wisata berkelanjutan di Kabupaten Pulau Morotai.",
    tanggal: "22 Desember 2026",
    waktuBaca: "3 menit baca",
  },
  {
    slug: "literasi-pesisir-morotai",
    kategori: "PENDIDIKAN",
    judul: "Ruang Belajar Pesisir: Menumbuhkan Minat Baca Siswa di Morotai",
    ringkasan:
      "Inisiatif komunitas dan tenaga pendidik dalam mendekatkan bahan ajar kontekstual bagi pelajar kepulauan.",
    tanggal: "22 Desember 2026",
    waktuBaca: "4 menit baca",
  },
  {
    slug: "potensi-wisata-bahari-darame",
    kategori: "WISATA",
    judul: "Jejak Bahari dan Budaya Lokal: Peluang Wisata Berbasis Warga",
    ringkasan:
      "Mendorong paket wisata edukatif yang menjaga kebersihan garis pantai sekaligus membuka peluang ekonomi keluarga.",
    tanggal: "22 Desember 2026",
    waktuBaca: "3 menit baca",
  },
];

export default function Home() {
  const [aktif, setAktif] = useState<string>("BERANDA");

  const list = useMemo(() => {
    if (aktif === "BERANDA") return BERITA;
    const cocok = BERITA.filter((b) => b.kategori === aktif);
    return cocok.length ? cocok : BERITA;
  }, [aktif]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <div className="bg-slate-950 text-white text-[11px] tracking-widest uppercase py-1.5 text-center">
        DALOHA
      </div>

      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => setAktif("BERANDA")}
            className="flex items-center gap-1 select-none text-left"
          >
            <img src="/logo-daloha.png" alt="Logo DALOHA" className="h-11 w-auto shrink-0 object-contain" />
            <span className="text-[30px] font-extrabold leading-none tracking-tight -ml-1.5">
              <span className="bg-gradient-to-r from-[#02779e] via-[#00a8a8] to-[#14b8a6] bg-clip-text text-transparent">
                aloha
              </span>
              <span className="text-sm font-bold text-slate-950 ml-0.5">.com</span>
            </span>
          </button>
          <p className="text-xs sm:text-sm font-medium text-slate-600">PENDIDIKAN, LINGKUNGAN, WISATA</p>
        </div>

        <nav className="bg-[#0b7a6b] text-white">
          <div className="mx-auto flex max-w-6xl items-center gap-2 sm:gap-4 overflow-x-auto px-4 py-2 text-xs font-bold tracking-wide whitespace-nowrap">
            {KATEGORI.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setAktif(label)}
                className={`rounded px-2.5 py-1 transition-colors ${
                  aktif === label ? "bg-white text-[#0b7a6b]" : "text-white hover:bg-white/15"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <BreakingNewsTicker />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 space-y-8">
        <section className="rounded-2xl bg-gradient-to-br from-[#063b36] via-[#0a5c53] to-[#0e7a6d] p-8 sm:p-12 text-white shadow-sm">
          <span className="inline-block rounded-md bg-white/15 px-3 py-1 text-[11px] font-bold tracking-widest uppercase">
            
          </span>
          <h1 className="mt-5 max-w-2xl text-3xl sm:text-5xl font-extrabold leading-tight">
            Menyajikan Fakta, Mengawal Suara Publik.
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-teal-50/90 leading-relaxed">
            DALOHA hadir sebagai media jurnalistik yang independen, kritis, dan berpihak pada kepentingan publik.
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <h2 className="text-sm font-extrabold tracking-wider uppercase text-slate-900">
              {aktif === "BERANDA" ? "BERITA TERKINI" : `KANAL ${aktif}`}
            </h2>
            <span className="text-xs text-slate-500">{list.length} artikel ditampilkan</span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((item) => (
              <article
                key={item.slug}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs hover:border-[#0b7a6b] transition-colors flex flex-col"
              >
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden flex items-center justify-center">
                  <img
                    src="/logo-daloha.png"
                    alt={item.judul}
                    className="h-24 w-auto object-contain group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute left-3 top-3 rounded bg-[#0b7a6b] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase text-white">
                    {item.kategori}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    <Link href={`/berita/${item.slug}`} className="hover:text-[#0b7a6b] transition-colors">
                      {item.judul}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{item.ringkasan}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400">
                    <span>{item.tanggal}</span>
                    <span>{item.waktuBaca}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

            <div data-alamat-luar="true" className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-center text-xs text-slate-600">
        Alamat Redaksi: Kompleks Kilo 2, Jl. Amerika, Desa Daruba Pantai, RT 09 / RW 05, Kabupaten Pulau Morotai, Maluku Utara — Kode Pos 97772
      </div>
<footer className="mt-12 border-t border-slate-200 bg-[#f4f5f7] text-slate-700">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-1 select-none">
                <img src="/logo-daloha.png" alt="Logo DALOHA" className="h-10 w-auto shrink-0 object-contain" />
                <span className="text-[24px] font-extrabold leading-none tracking-tight -ml-1">
                  <span className="bg-gradient-to-r from-[#02779e] via-[#00a8a8] to-[#14b8a6] bg-clip-text text-transparent">
                    aloha
                  </span>
                  <span className="text-xs font-bold text-slate-950 ml-0.5">.com</span>
                </span>
              </div>
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-900">
                  PT. DALOHA MEDIA DIGITAL
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Perusahaan media massa daring yang menaungi DALOHA.com untuk masyarakat Maluku Utara.
                </p>
              </div>
              <SocialLinks />
            </div>

            <div className="md:col-span-4 space-y-5">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Alamat</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Kompleks Kilo 2, Jl. Amerika, Desa Daruba Pantai, RT 09 / RW 05, Kabupaten Pulau Morotai, Maluku Utara — Kode Pos 97772
                </p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Kontak</h4>
                <p className="mt-2 text-sm text-slate-600">redaksi@daloha.com</p>
                <p className="mt-1 text-sm text-slate-600">
                  <span className="font-bold text-slate-900">NIB</span> : 0000000000000
                </p>
              </div>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-y-4 gap-x-6 text-xs font-extrabold uppercase tracking-wider text-slate-800 h-fit">
              <Link href="/redaksi" className="hover:text-[#0b7a6b]">REDAKSI</Link>
              <Link href="/kode-etik" className="hover:text-[#0b7a6b]">KODE ETIK</Link>
              <Link href="/pedoman-media-siber" className="hover:text-[#0b7a6b]">PEDOMAN MEDIA SIBER</Link>
              <Link href="/tentang-kami" className="hover:text-[#0b7a6b]">TENTANG KAMI</Link>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-300 pt-5 text-center text-xs text-slate-600">
            copyright daloha.com © 2026
          </div>
        </div>

        <div className="bg-[#0b7a6b] text-white border-t border-teal-800">
          <BreakingNewsTicker />
        </div>
      </footer>
    </div>
  );
}