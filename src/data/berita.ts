export interface ArtikelBerita {
  slug: string;
  kategori: string;
  judul: string;
  ringkasan: string;
  waktu: string;
  penulis: string;
  gambar: string;
  isi: string[];
}

export const daftarBerita: ArtikelBerita[] = [
  {
    slug: "dinamika-kebijakan-daerah-maluku-utara",
    kategori: "POLITIK",
    judul: "Dinamika kebijakan daerah dan masa depan pembangunan Maluku Utara",
    ringkasan:
      "Evaluasi arah kebijakan publik, tata kelola anggaran, dan keterlibatan warga kepulauan.",
    waktu: "Berita Utama",
    penulis: "Redaksi DALOHA",
    gambar: "/IMG_8169.PNG",
    isi: [
      "Arah pembangunan di wilayah kepulauan menuntut kebijakan yang adaptif terhadap kondisi geografis, konektivitas antar-pulau, serta kebutuhan riil masyarakat pesisir.",
      "Dalam pembahasan kebijakan daerah, transparansi perencanaan dan akuntabilitas pelaksanaan program menjadi indikator utama apakah anggaran benar-benar menyentuh layanan dasar.",
      "DALOHA mendorong ruang dialog yang terbuka antara pemerintah daerah, DPRD, akademisi, dan komunitas lokal agar setiap keputusan publik terukur dampaknya.",
    ],
  },
  {
    slug: "mengawal-transparansi-dan-penegakan-hukum",
    kategori: "HUKUM",
    judul: "Mengawal transparansi dan penegakan hukum di daerah",
    ringkasan:
      "Catatan pengawasan publik terhadap proses hukum, perlindungan hak warga, dan kepastian aturan.",
    waktu: "Liputan Khusus",
    penulis: "Meja Hukum DALOHA",
    gambar: "/IMG_8169.PNG",
    isi: [
      "Penegakan hukum yang adil dan dapat diakses publik merupakan fondasi kepercayaan masyarakat terhadap institusi negara.",
      "Pengawasan jurnalisme investigatif membantu memastikan prosedur berjalan sesuai aturan tanpa tebang pilih, sekaligus menjaga asas praduga tak bersalah.",
      "Masyarakat juga membutuhkan informasi yang jelas mengenai saluran pengaduan dan pendampingan hukum di tingkat kabupaten/kota.",
    ],
  },
  {
    slug: "suara-masyarakat-pembangunan-daerah",
    kategori: "SOSIAL",
    judul: "Suara masyarakat menjadi bagian penting pembangunan daerah",
    ringkasan:
      "Praktik baik kolaborasi warga, perikanan berkelanjutan, dan ketahanan pangan lokal.",
    waktu: "Berita Terkini",
    penulis: "Kontributor Daerah DALOHA",
    gambar: "/IMG_8169.PNG",
    isi: [
      "Inisiatif berbasis komunitas—mulai dari pengelolaan sumber daya laut hingga penguatan ekonomi keluarga—sering kali menjadi penopang utama saat perubahan musim terjadi.",
      "Mendokumentasikan pengalaman warga di desa-desa membantu pembuat kebijakan melihat solusi yang sudah terbukti bekerja di lapangan.",
      "Melalui rubrik sosial, DALOHA menghadirkan liputan yang berimbang dan membumi.",
    ],
  },
];