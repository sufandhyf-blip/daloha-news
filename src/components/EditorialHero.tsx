import Link from "next/link";

export interface BeritaItem {
  slug: string;
  kategori: string;
  judul: string;
  ringkasan?: string;
  penulis?: string;
  tanggal?: string;
  gambar?: string;
}

interface EditorialHeroProps {
  headline: BeritaItem;
  subHeadlines?: BeritaItem[];
  terbaru: BeritaItem[];
}

function MediaBox({
  src,
  alt,
  className = "",
  badge,
}: {
  src?: string;
  alt: string;
  className?: string;
  badge?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#0f2933] via-[#0d4f4f] to-[#0b3a3a] ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.28),transparent_60%)]" />
      )}
      {badge && (
        <span className="absolute bottom-3 left-3 bg-[#0a0a0a]/85 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-[#14b8a6] uppercase backdrop-blur-sm">
          {badge}
        </span>
      )}
    </div>
  );
}

export default function EditorialHero({
  headline,
  subHeadlines = [],
  terbaru,
}: EditorialHeroProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Link href={`/berita/${headline.slug}`} className="group block">
            <MediaBox
              src={headline.gambar}
              alt={headline.judul}
              badge={`HEADLINE • ${headline.kategori}`}
              className="aspect-[16/9] w-full rounded-sm border border-white/10"
            />
            <div className="mt-4">
              <span className="text-[11px] font-bold tracking-widest text-[#14b8a6] uppercase">
                {headline.kategori}
              </span>
              <h1 className="mt-1.5 font-serif text-3xl leading-tight font-bold text-[#ededed] transition-colors group-hover:text-[#14b8a6] sm:text-4xl">
                {headline.judul}
              </h1>
              {headline.ringkasan && (
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {headline.ringkasan}
                </p>
              )}
              <div className="mt-3 flex items-center gap-2 text-xs text-neutral-400">
                <span>{headline.penulis ?? "Redaksi DALOHA"}</span>
                {headline.tanggal && (
                  <>
                    <span>•</span>
                    <span>{headline.tanggal}</span>
                  </>
                )}
              </div>
            </div>
          </Link>

          {subHeadlines.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-3">
              {subHeadlines.slice(0, 3).map((item) => (
                <Link
                  key={item.slug}
                  href={`/berita/${item.slug}`}
                  className="group block border-l border-white/10 pl-0 sm:pl-4 sm:first:border-l-0 sm:first:pl-0"
                >
                  <span className="text-[10px] font-bold tracking-widest text-[#14b8a6] uppercase">
                    {item.kategori}
                  </span>
                  <h2 className="mt-1 font-serif text-base leading-snug font-semibold text-[#ededed] transition-colors group-hover:text-[#14b8a6]">
                    {item.judul}
                  </h2>
                </Link>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-7">
          <div className="border-b-2 border-[#14b8a6] pb-2">
            <h2 className="text-xs font-extrabold tracking-widest text-[#ededed] uppercase">
              Berita Terbaru
            </h2>
          </div>

          <ul className="divide-y divide-white/10">
            {terbaru.map((item) => (
              <li key={item.slug} className="py-4 first:pt-4">
                <Link
                  href={`/berita/${item.slug}`}
                  className="group flex items-start gap-3.5"
                >
                  <MediaBox
                    src={item.gambar}
                    alt={item.judul}
                    className="h-16 w-20 shrink-0 rounded-sm border border-white/10"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold tracking-widest text-[#14b8a6] uppercase">
                      {item.kategori}
                    </span>
                    <h3 className="mt-0.5 line-clamp-3 font-serif text-sm leading-snug font-semibold text-[#ededed] transition-colors group-hover:text-[#14b8a6]">
                      {item.judul}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
