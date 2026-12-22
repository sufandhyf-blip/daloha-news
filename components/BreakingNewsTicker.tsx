"use client";

import React from "react";

const headlines = [
  "DALOHA.com: Menyajikan Fakta, Mengawal Suara Publik Maluku Utara",
  "Fokus Pendidikan, Lingkungan, dan Pengembangan Wisata Pulau Morotai",
  "Redaksi menerima kiriman opini, informasi kegiatan, dan laporan warga melalui email resmi",
];

export default function BreakingNewsTicker() {
  return (
    <div className="w-full overflow-hidden bg-[#0b7a6b] text-white border-y border-teal-800">
      <div className="mx-auto flex max-w-6xl items-center">
        <div className="shrink-0 bg-slate-950 px-3 sm:px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white">
          Breaking News
        </div>
        <div className="relative flex-1 overflow-hidden py-2">
          <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap text-xs sm:text-sm font-medium">
            {[...headlines, ...headlines].map((text, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 28s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
