"use client";

import React from "react";

const NAV_ITEMS = [
  { label: "BERANDA", href: "#beranda" },
  { label: "NASIONAL", href: "#nasional" },
  { label: "POLITIK", href: "#politik" },
  { label: "HUKUM", href: "#hukum" },
  { label: "SOSIAL", href: "#sosial" },
  { label: "EKONOMI", href: "#ekonomi" },
  { label: "DAERAH", href: "#daerah" },
  { label: "OPINI", href: "#opini" },
  { label: "PENDIDIKAN", href: "#pendidikan" },
  { label: "LINGKUNGAN", href: "#lingkungan" },
  { label: "WISATA", href: "#wisata" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f4f6f6] text-slate-900">
      {/* Top Bar */}
      <div className="bg-[#0b1318] py-1.5 text-center text-[11px] font-medium tracking-[0.14em] text-white">
        DALOHA
      </div>

      {/* Brand Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <a href="/" className="flex items-center gap-1.5">
            <svg className="h-9 w-9" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <path
                d="M7 6H20C29.3888 6 36 12.268 36 20C36 27.732 29.3888 34 20 34H7V6Z"
                fill="#0b7a8a"
              />
              <path d="M7 6L24 20L7 34V6Z" fill="#0f9d76" />
            </svg>
            <span className="text-2xl font-extrabold tracking-tight text-[#0b3b4a]">
              aloha<span className="text-sm font-semibold text-[#0f8a78]">.com</span>
            </span>
          </a>

          <p className="hidden text-sm font-medium text-[#0c7b83] sm:block">
            Media Informasi dan Jurnalistik
          </p>
        </div>

        {/* Navigation Bar */}
        <nav className="bg-[#0b7c73]">
          <div className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-4 py-2.5 text-xs font-bold tracking-wider text-white">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="shrink-0 transition hover:text-teal-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        <section
          id="beranda"
          className="rounded-2xl bg-gradient-to-r from-[#084c4b] via-[#0b6861] to-[#0e7a6d] px-7 py-12 text-white shadow-sm sm:px-12 sm:py-14"
        >
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] uppercase">
            
          </span>

          <h1 className="mt-5 max-w-2xl text-3xl leading-tight font-extrabold sm:text-5xl">
            Menyajikan Fakta, Mengawal Suara Publik.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-teal-50/95 sm:text-base">
            DALOHA hadir sebagai media jurnalistik yang independen, kritis, dan
            berpihak pada kepentingan publik.
          </p>
        </section>

        {/* Berita Terkini */}
        <section id="berita-terkini" className="mt-8">
          <div className="flex items-center justify-between border-b-2 border-[#0b7c73] pb-2">
            <h2 className="text-lg font-extrabold tracking-wide text-slate-900">
              BERITA TERKINI
            </h2>
            <span className="text-xs font-semibold text-slate-500">DALOHA NEWS</span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
              <span className="text-xs font-bold tracking-wider text-[#0b7c73] uppercase">
                LINGKUNGAN
              </span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                DALOHA.COM
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Media informasi dan jurnalistik lokal yang mengangkat isu pendidikan,
                pelestarian lingkungan, dan potensi wisata daerah.
              </p>
              <p className="mt-4 text-xs text-slate-400">22 Desember 2026</p>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
            <div data-alamat-luar="true" className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-center text-xs text-slate-600">
        Alamat Redaksi: Kompleks Kilo 2, Jl. Amerika, Desa Daruba Pantai, RT 09 / RW 05, Kabupaten Pulau Morotai, Maluku Utara — Kode Pos 97772
      </div>
<footer className="mt-12 border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
          <p className="text-xs text-slate-500">
            © 2026 DALOHA.com — Media Informasi dan Jurnalistik
          </p>
        </div>
      </footer>
    </div>
  );
}