import { KODE_ETIK_JURNALISTIK } from "@/data/redaksi";

export default function KodeEtikPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Kode Etik Jurnalistik</h1>
      <div className="space-y-3">
        {KODE_ETIK_JURNALISTIK.pasal.map((item) => (
          <section key={item.pasal} className="rounded-lg border p-4">
            <h2 className="font-semibold mb-1">{item.pasal}</h2>
            <p className="text-sm leading-relaxed">{item.ringkasan}</p>
          </section>
        ))}
      </div>
      <p className="text-xs text-slate-500">{KODE_ETIK_JURNALISTIK.penetapan}</p>
    </main>
  );
}
