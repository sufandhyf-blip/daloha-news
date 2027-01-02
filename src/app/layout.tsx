import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "DALOHA.com | Menyajikan Fakta, Mengawal Suara Publik.",
  description:
    "DALOHA hadir sebagai media jurnalistik yang independen, kritis, dan berpihak pada kepentingan publik.",
};

const NAV_ITEMS = [
  { label: "BERANDA", href: "/" },
  { label: "NASIONAL", href: "/?kategori=Nasional" },
  { label: "POLITIK", href: "/?kategori=Politik" },
  { label: "HUKUM", href: "/?kategori=Hukum" },
  { label: "SOSIAL", href: "/?kategori=Sosial" },
  { label: "EKONOMI", href: "/?kategori=Ekonomi" },
  { label: "DAERAH", href: "/?kategori=Daerah" },
  { label: "OPINI", href: "/?kategori=Opini" },
  { label: "PENDIDIKAN", href: "/?kategori=Pendidikan" },
  { label: "LINGKUNGAN", href: "/?kategori=Lingkungan" },
  { label: "WISATA", href: "/?kategori=Wisata" },
];

const BREAKING_ITEMS = [
  "Fokus Pendidikan, Lingkungan, dan Pengembangan Wisata Pulau Morotai",
  "Redaksi menerima kiriman opini, informasi kegiatan, dan laporan warga",
  "Mengawal transparansi kebijakan publik di Maluku Utara",
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <header className="w-full border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-baseline gap-0.5">
              <span className="text-3xl font-black tracking-tight text-[#0d8a6a]">
                D
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                aloha
              </span>
              <span className="text-xs font-semibold text-slate-500">.com</span>
            </Link>
            <span className="hidden text-xs font-semibold tracking-wider text-slate-500 uppercase sm:inline">
              PENDIDIKAN, LINGKUNGAN, WISATA
            </span>
          </div>

          <nav className="bg-[#0d7a5f] text-white">
            <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 text-[11px] font-bold tracking-wider sm:px-6 lg:px-8">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`shrink-0 rounded-sm px-2.5 py-1 transition-colors ${
                    idx === 0
                      ? "bg-[#064e3b] text-white"
                      : "text-emerald-50 hover:bg-white/15"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="bg-[#0f8a6b] text-white">
            <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-4 py-1.5 text-xs sm:px-6 lg:px-8">
              <span className="shrink-0 bg-slate-950 px-2 py-0.5 text-[10px] font-extrabold tracking-widest uppercase">
                BREAKING NEWS
              </span>
              <div className="flex items-center gap-6 whitespace-nowrap text-emerald-50">
                {BREAKING_ITEMS.map((text) => (
                  <span key={text}>• {text}</span>
                ))}
              </div>
            </div>
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
