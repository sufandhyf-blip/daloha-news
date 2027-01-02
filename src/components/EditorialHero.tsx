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

  const getGambar = (item: ArtikelBerita) => {
    const raw = item as unknown as { gambar?: string; image?: string; thumbnail?: string };
    return raw.gambar ?? raw.image ?? raw.thumbnail ?? "/logo-daloha.png";
  };

  const headlineTanggal = getTanggal(headline);

  return (
    <section className="grid grid-cols-1 gap-8 border-b border-[var(--border,currentColor)]/20 pb-8 lg:grid-cols-12">
      <article className="lg:col-span-8">
        <Link href={`/berita/${headline.slug}`} className="group block">
          <div className="aspect-video w-full overflow-hidden bg-black/5">
            <img
              src={getGambar(headline)}
              alt={headline.judul}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[var(--accent,inherit)]">
            {headline.kategori}
          </p>
          <h1 className="mt-1 font-serif text-2xl font-bold leading-snug group-hover:underline md:text-4xl">
            {headline.judul}
          </h1>
          <p className="mt-2 text-sm leading-relaxed opacity-80 md:text-base">
            {headline.ringkasan}
          </p>
          <p className="mt-2 text-xs opacity-65">
            {headline.penulis}{headlineTanggal ? ` • ${headlineTanggal}` : ""}
          </p>
        </Link>
      </article>

      <aside className="lg:col-span-4 lg:border-l lg:border-[var(--border,currentColor)]/20 lg:pl-6">
        <h2 className="border-b-2 border-[var(--accent,inherit)] pb-2 text-sm font-bold uppercase tracking-wider">
          Berita Terbaru
        </h2>
        <ul className="divide-y divide-[var(--border,currentColor)]/15">
          {samping.map((item) => {
            const tgl = getTanggal(item);
            return (
              <li key={item.slug} className="py-3">
                <Link href={`/berita/${item.slug}`} className="group block">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent,inherit)]">
                    {item.kategori}
                  </p>
                  <h3 className="mt-0.5 font-serif text-base font-semibold leading-snug group-hover:underline">
                    {item.judul}
                  </h3>
                  {tgl ? <p className="mt-1 text-xs opacity-65">{tgl}</p> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
    </section>
  );
}