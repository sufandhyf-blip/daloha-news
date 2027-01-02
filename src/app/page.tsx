import Link from "next/link";
import { EditorialHero } from "@/components/EditorialHero";
import { beritaList, type ArtikelBerita } from "@/data/berita";

function getKategori(item: ArtikelBerita): string {
  return (item.kategori || "Berita").toUpperCase();
}

export default function HomePage() {
  const daftar = Array.isArray(beritaList) ? beritaList : [];
  const terkini = daftar.slice(0, 3);

  return (
    <div className="bg-white pb-14">
      <EditorialHero items={daftar} />

      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-2">
          <h2 className="text-xs font-extrabold tracking-widest text-slate-900 uppercase">
            BERITA TERKINI
          </h2>
          <span className="text-xs text-slate-500">
            {terkini.length} artikel ditampilkan
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {terkini.map((item) => (
            <Link
              key={item.slug}
              href={`/berita/${item.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-[#0d7a5f] hover:shadow-sm"
            >
              <div>
                <span className="inline-block rounded-sm bg-[#0d7a5f] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                  {getKategori(item)}
                </span>
                <h3 className="mt-3 text-lg leading-snug font-bold text-slate-900 group-hover:text-[#0d7a5f]">
                  {item.judul}
                </h3>
                {item.ringkasan && (
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                    {item.ringkasan}
                  </p>
                )}
              </div>
              <span className="mt-4 text-xs font-semibold text-[#0d7a5f]">
                Baca selengkapnya →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
