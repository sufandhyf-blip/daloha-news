import Link from "next/link";
import type { ArtikelBerita } from "@/data/berita";

export function EditorialHero({ items }: { items: ArtikelBerita[] }) {
  const list = Array.isArray(items) ? items : [];
  const headline = list.find((b) => Boolean((b as { isHeadline?: boolean }).isHeadline)) ?? list[0];
  const samping = list.filter((b) => b.slug !== headline?.slug).slice(0, 5);

  if (!headline) return null;

  const getTanggal = (item: ArtikelBerita) => {
    const raw = item as unknown as { tanggal?: string; tanggalPublikasi?: string; createdAt?: string };
    return raw.tanggal ?? raw.tanggalPublikasi ?? raw.createdAt ?? "";
  };

  const headlineTanggal = getTanggal(headline);

  return (
    <section className="grid grid-cols-1 gap-8 border-b border-teal-500/30 pb-8 lg:grid-cols-12">
      <article className="lg:col-span-8">
        <Link href={`/berita/${headline.slug}`} className="group block">
          <div className="flex aspect-video w-full flex-col justify-end border border-teal-500/30 bg-gradient-to-br from-[#0b3b5c] via-[#0f766e] to-[#14b8a6]/30 p-6">
            <span className="w-fit rounded bg-black/40 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-teal-200">
              Headline • {headline.kategori}
            </span>
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#14b8a6]">
            {headline.kategori}
          </p>
          <h1 className="mt-1 font-serif text-2xl font-bold leading-snug text-[#ededed] group-hover:underline md:text-4xl">
            {headline.judul}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#ededed]/80 md:text-base">
            {headline.ringkasan}
          </p>
          <p className="mt-2 text-xs text-[#ededed]/65">
            {headline.penulis}{headlineTanggal ? ` • ${headlineTanggal}` : ""}
          </p>
        </Link>
      </article>

      <aside className="lg:col-span-4 lg:border-l lg:border-teal-500/30 lg:pl-6">
        <h2 className="border-b-2 border-[#14b8a6] pb-2 text-sm font-bold uppercase tracking-wider text-[#ededed]">
          Berita Terbaru
        </h2>
        <ul className="divide-y divide-teal-500/20">
          {samping.map((item) => {
            const tgl = getTanggal(item);
            return (
              <li key={item.slug} className="py-3">
                <Link href={`/berita/${item.slug}`} className="group block">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#14b8a6]">
                    {item.kategori}
                  </p>
                  <h3 className="mt-0.5 font-serif text-base font-semibold leading-snug text-[#ededed] group-hover:underline">
                    {item.judul}
                  </h3>
                  {tgl ? <p className="mt-1 text-xs text-[#ededed]/65">{tgl}</p> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
    </section>
  );
}