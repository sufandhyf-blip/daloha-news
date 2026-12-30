import { ALAMAT_DALOHA, SUSUNAN_REDAKSI, WARTAWAN_WILAYAH } from "@/data/redaksi";

export default function RedaksiPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 space-y-10">
      <section>
        <h1 className="text-2xl font-bold mb-4">Susunan Redaksi DALOHA.com</h1>
        <div className="overflow-x-auto border rounded-lg">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100">
              <tr><th className="p-3">No</th><th className="p-3">Nama</th><th className="p-3">Jabatan</th></tr>
            </thead>
            <tbody>
              {SUSUNAN_REDAKSI.map((item, i) => (
                <tr key={item.nama} className="border-t">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3 font-medium">{item.nama}</td>
                  <td className="p-3">{item.jabatan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-bold mb-3">Wartawan Wilayah</h2>
        <div className="overflow-x-auto border rounded-lg">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100">
              <tr><th className="p-3">No</th><th className="p-3">Wilayah</th><th className="p-3">Wartawan</th></tr>
            </thead>
            <tbody>
              {WARTAWAN_WILAYAH.map((w, i) => (
                <tr key={w.wilayah} className="border-t">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3">{w.wilayah}</td>
                  <td className="p-3 text-slate-400">{w.wartawan || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="rounded-lg border p-5">
        <h2 className="text-lg font-bold mb-2">Alamat Redaksi</h2>
        <p>{ALAMAT_DALOHA.jalan}, {ALAMAT_DALOHA.rtRw}</p>
        <p>{ALAMAT_DALOHA.kabupaten} — Kode Pos {ALAMAT_DALOHA.kodePos}</p>
      </section>
    </main>
  );
}
