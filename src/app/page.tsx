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