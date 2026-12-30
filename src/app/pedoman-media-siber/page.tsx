import { PEDOMAN_MEDIA_SIBER } from "@/data/redaksi";

export default function PedomanMediaSiberPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Pedoman Media Siber</h1>
      <p className="leading-relaxed">{PEDOMAN_MEDIA_SIBER.pembuka}</p>
      <div className="space-y-4">
        {PEDOMAN_MEDIA_SIBER.pasal.map((item) => (
          <section key={item.judul} className="rounded-lg border p-4">
            <h2 className="font-semibold mb-1">{item.judul}</h2>
            <p className="text-sm leading-relaxed">{item.isi}</p>
          </section>
        ))}
      </div>
      <p className="text-xs text-slate-500">{PEDOMAN_MEDIA_SIBER.sumber}</p>
    </main>
  );
}
