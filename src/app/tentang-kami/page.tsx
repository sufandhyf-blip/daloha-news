import { ALAMAT_DALOHA, TENTANG_KAMI_PARAGRAF } from "@/data/redaksi";

export default function TentangKamiPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Tentang Kami — DALOHA.com</h1>
      <div className="space-y-4 leading-relaxed">
        {TENTANG_KAMI_PARAGRAF.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="rounded-lg border p-5">
        <h2 className="font-bold mb-1">Alamat Kantor</h2>
        <p>{ALAMAT_DALOHA.jalan}, {ALAMAT_DALOHA.rtRw}</p>
        <p>{ALAMAT_DALOHA.kabupaten} — Kode Pos {ALAMAT_DALOHA.kodePos}</p>
      </div>
    </main>
  );
}
