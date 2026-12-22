import Link from "next/link";

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-900 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0b7a6b]">DALOHA.com</p>
        <h1 className="mt-2 text-3xl font-extrabold">Pedoman Pemberitaan Media Siber</h1>
        <p className="mt-2 text-sm text-slate-600">Aturan verifikasi konten, ralat, dan UGC di portal DALOHA.com.</p>
      </div>
      <p className="text-base leading-relaxed text-slate-700">Berita yang dipublikasikan melalui verifikasi berlapis. Permintaan koreksi, hak jawab, atau pencabutan konten yang terbukti melanggar ketentuan dapat dikirimkan melalui kanal resmi redaksi dengan identitas yang jelas.</p>
      <div className="pt-4">
        <Link href="/" className="inline-block rounded-lg bg-[#0b7a6b] px-4 py-2 text-sm font-bold text-white hover:bg-[#096458]">
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
