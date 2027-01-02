import Link from "next/link";
import type { ArtikelBerita } from "@/data/berita";

interface EditorialHeroProps {
  items?: ArtikelBerita[];
}

export function EditorialHero({ items = [] }: EditorialHeroProps) {
  const lead = items[0];

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 pb-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl bg-gradient-to-r from-[#065f46] via-[#0d7a5f] to-[#0f9f7d] px-6 py-10 text-white shadow-sm sm:px-10 sm:py-14">
        <span className="inline-block rounded-sm bg-black/25 px-3 py-1 text-[11px] font-bold tracking-widest uppercase">
          PORTAL BERITA
        </span>

        <h1 className="mt-5 max-w-3xl text-3xl leading-tight font-black tracking-tight sm:text-5xl">
          Menyajikan Fakta,
          <br />
          Mengawal Suara Publik.
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-50/95 sm:text-base">
          DALOHA hadir sebagai media jurnalistik yang independen, kritis, dan
          berpihak pada kepentingan publik.
        </p>

        {lead && (
          <div className="mt-6">
            <Link
              href={`/berita/${lead.slug}`}
              className="inline-flex items-center gap-2 rounded-md bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/25"
            >
              <span>Sorotan Utama: {lead.judul}</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default EditorialHero;
