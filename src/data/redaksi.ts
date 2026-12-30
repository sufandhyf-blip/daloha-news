export interface AnggotaRedaksi {
  nama: string;
  jabatan: string;
}

export interface WilayahLiputan {
  wilayah: string;
  wartawan: string;
}

export const ALAMAT_DALOHA = {
  nama: "DALOHA.com",
  jalan: "Kompleks Kilo 2, Jl. Amerika, Desa Daruba Pantai",
  rtRw: "RT 09 / RW 05",
  kabupaten: "Kabupaten Pulau Morotai, Maluku Utara",
  kodePos: "97772",
};

export const TENTANG_KAMI_PARAGRAF = [
  "DALOHA.com adalah platform media jurnalistik yang berbasis di Pulau Morotai, Maluku Utara, hadir untuk menyajikan informasi, berita, dan fakta secara aktual, berimbang, serta terpercaya.",
  "Nama Daloha berasal dari bahasa Galela yang berarti bagus. Nama ini berakar dari kekayaan bahasa dan kearifan lokal masyarakat Galela, sebagai identitas budaya yang menjadi landasan kami dalam membangun jurnalisme yang inovatif, kritis, independen, dan berpihak pada kepentingan publik.",
  "DALOHA.com hadir untuk menyuarakan aspirasi masyarakat, mengangkat potensi daerah, serta merekam berbagai peristiwa dan dinamika kehidupan di Maluku Utara, khususnya di Pulau Morotai dan sekitarnya.",
];

export const SUSUNAN_REDAKSI: AnggotaRedaksi[] = [
  { nama: "Lasurdin L. Madelis", jabatan: "Direktur (Penanggung Jawab)" },
  { nama: "Mhirza Saibi", jabatan: "Pimpinan Redaksi" },
  { nama: "Sufandi Seng", jabatan: "Koordinator Liputan dan IT" },
  { nama: "Mujijat Mandea", jabatan: "Desainer" },
  { nama: "Julfikar Efendi Pinang", jabatan: "Koordinator Pembina" },
  { nama: "Rachmawati", jabatan: "Bendahara" },
];

export const WARTAWAN_WILAYAH: WilayahLiputan[] = [
  { wilayah: "Pulau Morotai", wartawan: "" },
  { wilayah: "Halmahera Utara", wartawan: "" },
  { wilayah: "Halmahera Tengah", wartawan: "" },
  { wilayah: "Halmahera Timur", wartawan: "" },
  { wilayah: "Halmahera Barat", wartawan: "" },
  { wilayah: "Halmahera Selatan", wartawan: "" },
  { wilayah: "Pulau Taliabu", wartawan: "" },
  { wilayah: "Kota Tidore", wartawan: "" },
  { wilayah: "Kota Ternate", wartawan: "" },
  { wilayah: "Kepulauan Sula", wartawan: "" },
  { wilayah: "Jakarta", wartawan: "" },
];

export const PEDOMAN_MEDIA_SIBER = {
  sumber: "Dewan Pers (Jakarta, 3 Februari 2012) — https://dewanpers.or.id/",
  pembuka:
    "Kemerdekaan berpendapat, kemerdekaan berekspresi, dan kemerdekaan pers adalah hak asasi manusia yang dilindungi Pancasila, Undang-Undang Dasar 1945, dan Deklarasi Universal Hak Asasi Manusia PBB. Pedoman Pemberitaan Media Siber disusun bersama Dewan Pers, organisasi pers, pengelola media siber, dan masyarakat sesuai UU No. 40 Tahun 1999 tentang Pers dan Kode Etik Jurnalistik.",
  pasal: [
    { judul: "1. Ruang Lingkup", isi: "Media Siber adalah segala bentuk media yang menggunakan wahana internet dan melaksanakan kegiatan jurnalistik serta memenuhi syarat UU Pers dan Standar Perusahaan Pers Dewan Pers. Isi Buatan Pengguna (UGC) mencakup artikel, gambar, komentar, suara, video, dan unggahan lain yang melekat pada media siber." },
    { judul: "2. Verifikasi dan Keberimbangan Berita", isi: "Setiap berita pada prinsipnya harus melalui verifikasi, dan berita yang dapat merugikan pihak lain memerlukan verifikasi pada berita yang sama. Pengecualian wajib disertai catatan klarifikasi di akhir berita dalam tanda kurung dan huruf miring, lalu diikuti pemutakhiran." },
    { judul: "3. Isi Buatan Pengguna (User Generated Content)", isi: "Wajib mencantumkan syarat dan ketentuan yang tidak bertentangan dengan UU Pers dan KEJ, mewajibkan registrasi/login serta persetujuan bebas hoaks, fitnah, sadis, cabul, SARA, kekerasan, dan diskriminasi. Pengaduan wajib ditindaklanjuti maksimal 2 x 24 jam." },
    { judul: "4. Ralat, Koreksi, dan Hak Jawab", isi: "Mengacu pada UU Pers, KEJ, dan Pedoman Hak Jawab Dewan Pers; wajib ditautkan pada berita terkait dan mencantumkan waktu pemuatan. Pelanggaran layanan hak jawab dapat dikenai pidana denda paling banyak Rp500.000.000." },
    { judul: "5. Pencabutan Berita", isi: "Berita tidak dapat dicabut karena sensor pihak luar kecuali terkait SARA, kesusilaan, masa depan anak, pengalaman traumatik korban, atau pertimbangan Dewan Pers, disertai alasan dan pengumuman publik." },
    { judul: "6. Iklan", isi: "Wajib membedakan tegas antara produk berita dan iklan. Konten berbayar/advertorial wajib mencantumkan keterangan advertorial, iklan, ads, sponsored, atau penanda sejenis." },
    { judul: "7. Hak Cipta", isi: "Wajib menghormati hak cipta sesuai peraturan perundang-undangan yang berlaku." },
    { judul: "8. Pencantuman Pedoman", isi: "Wajib mencantumkan Pedoman Pemberitaan Media Siber di media secara terang dan jelas." },
    { judul: "9. Sengketa", isi: "Penilaian akhir atas sengketa pelaksanaan Pedoman Pemberitaan Media Siber diselesaikan oleh Dewan Pers." },
  ],
};

export const KODE_ETIK_JURNALISTIK = {
  penetapan:
    "Jakarta, Selasa, 14 Maret 2006 (Peraturan Dewan Pers No. 6/Peraturan-DP/V/2008 tentang Pengesahan SK Dewan Pers No. 03/SK-DP/III/2006).",
  pasal: [
    { pasal: "Pasal 1", ringkasan: "Wartawan Indonesia bersikap independen, menghasilkan berita yang akurat, berimbang, dan tidak beritikad buruk." },
    { pasal: "Pasal 2", ringkasan: "Wartawan Indonesia menempuh cara-cara yang profesional dalam melaksanakan tugas jurnalistik." },
    { pasal: "Pasal 3", ringkasan: "Wartawan Indonesia selalu menguji informasi, memberitakan secara berimbang, tidak mencampurkan fakta dan opini yang menghakimi, serta menerapkan asas praduga tak bersalah." },
    { pasal: "Pasal 4", ringkasan: "Wartawan Indonesia tidak membuat berita bohong, fitnah, sadis, dan cabul." },
    { pasal: "Pasal 5", ringkasan: "Wartawan Indonesia tidak menyebutkan dan menyiarkan identitas korban kejahatan susila dan tidak menyebutkan identitas anak yang menjadi pelaku kejahatan." },
    { pasal: "Pasal 6", ringkasan: "Wartawan Indonesia tidak menyalahgunakan profesi dan tidak menerima suap." },
    { pasal: "Pasal 7", ringkasan: "Wartawan Indonesia memiliki hak tolak, menghargai embargo, informasi latar belakang, dan off the record sesuai kesepakatan." },
    { pasal: "Pasal 8", ringkasan: "Wartawan Indonesia tidak menulis atau menyiarkan berita berdasarkan prasangka atau diskriminasi serta tidak merendahkan martabat kelompok rentan." },
    { pasal: "Pasal 9", ringkasan: "Wartawan Indonesia menghormati hak narasumber tentang kehidupan pribadinya, kecuali untuk kepentingan publik." },
    { pasal: "Pasal 10", ringkasan: "Wartawan Indonesia segera mencabut, meralat, dan memperbaiki berita yang keliru dan tidak akurat disertai permintaan maaf." },
    { pasal: "Pasal 11", ringkasan: "Wartawan Indonesia melayani hak jawab dan hak koreksi secara proporsional. Penilaian akhir atas pelanggaran dilakukan Dewan Pers." },
  ],
};
