"use client";

import React from "react";

type Variant = "share" | "footer";

interface SocialLinksProps {
  variant?: Variant;
  url?: string;
  title?: string;
}

const ICONS = {
  facebook: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V12H8v3h2v6h3v-6h2.2l.8-3H13V9.5c0-.3.2-.5.5-.5z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M17.5 4h2.8l-6.1 7 7.2 9h-5.6l-4.4-5.8L6.3 20H3.5l6.5-7.5L3.1 4h5.8l4 5.3L17.5 4zm-1 14.3h1.6L7.9 5.6H6.2l10.3 12.7z" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M16.6 3c.4 1.7 1.4 3 3.1 3.4v2.7c-1.2 0-2.2-.4-3.1-1v6.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.8a2.8 2.8 0 1 0 1.9 2.7V3h2.8z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-[2]" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.3" cy="6.7" r="1" className="fill-current stroke-none" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M21.2 7.4a2.7 2.7 0 0 0-1.9-1.9C17.6 5 12 5 12 5s-5.6 0-7.3.5A2.7 2.7 0 0 0 2.8 7.4 28.5 28.5 0 0 0 2.3 12a28.5 28.5 0 0 0 .5 4.6 2.7 2.7 0 0 0 1.9 1.9C6.4 19 12 19 12 19s5.6 0 7.3-.5a2.7 2.7 0 0 0 1.9-1.9 28.5 28.5 0 0 0 .5-4.6 28.5 28.5 0 0 0-.5-4.6zM10.2 15V9l5 3-5 3z" />
    </svg>
  ),
  pinterest: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-3.3 17.4c0-.7 0-1.6.2-2.4l1.3-5.4s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.5-1 3.9-.3 1.2.6 2.1 1.7 2.1 2.1 0 3.5-2.7 3.5-5.9 0-2.4-1.6-4.2-4.6-4.2-3.3 0-5.4 2.5-5.4 5.3 0 1 .3 1.7.8 2.2.2.2.2.3.2.5l-.3 1.2c-.1.2-.2.3-.5.2-1.4-.6-2.1-2.3-2.1-4.1 0-3.1 2.6-6.8 7.7-6.8 4.1 0 6.8 3 6.8 6.2 0 4.2-2.3 7.3-5.8 7.3-1.2 0-2.3-.6-2.6-1.3l-.8 3.1c-.3 1-.9 2.1-1.4 2.8A9 9 0 1 0 12 3z" />
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M19.8 5.2 3.6 11.4c-1.1.4-1.1 1-.2 1.3l4.1 1.3 9.6-6c.5-.3.9-.1.5.2l-7.8 7-.3 4.3c.4 0 .6-.2.9-.4l2-2 4.2 3.1c.8.4 1.3.2 1.5-.7l2.7-12.7c.3-1.1-.4-1.6-1.2-1.2z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M12 3.5A8.3 8.3 0 0 0 4.8 16L3.6 20.4l4.5-1.2A8.3 8.3 0 1 0 12 3.5zm4.8 11.8c-.2.6-1.2 1.1-1.7 1.2-.5.1-1.1.1-1.8-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.5.3.6.9 2.2 1 2.4.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.5 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.9.9 2.2 1 .3.1.5.2.6.4.1.2.1.8-.1 1.4z" />
    </svg>
  ),
  rss: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <circle cx="6.5" cy="17.5" r="2" />
      <path d="M4.5 10.5a9 9 0 0 1 9 9h-2.5a6.5 6.5 0 0 0-6.5-6.5v-2.5zm0-5a14 14 0 0 1 14 14H16A11.5 11.5 0 0 0 4.5 8V5.5z" />
    </svg>
  ),
};

export default function SocialLinks({
  variant = "footer",
  url = "https://daloha.com",
  title = "DALOHA",
}: SocialLinksProps) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  if (variant === "share") {
    const shareItems = [
      {
        name: "Facebook",
        href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        className: "text-[#1877F2] border-[#1877F2]/35 hover:bg-[#1877F2]/10",
        icon: ICONS.facebook,
      },
      {
        name: "X",
        href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
        className: "text-slate-900 border-slate-300 hover:bg-slate-100",
        icon: ICONS.x,
      },
      {
        name: "TikTok",
        href: "https://www.tiktok.com/@dalohacom",
        className: "text-slate-950 border-slate-300 hover:bg-slate-100",
        icon: ICONS.tiktok,
      },
      {
        name: "Pinterest",
        href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`,
        className: "text-[#E60023] border-[#E60023]/35 hover:bg-[#E60023]/10",
        icon: ICONS.pinterest,
      },
      {
        name: "Telegram",
        href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
        className: "text-[#26A5E4] border-[#26A5E4]/35 hover:bg-[#26A5E4]/10",
        icon: ICONS.telegram,
      },
      {
        name: "WhatsApp",
        href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
        className: "text-[#25D366] border-[#25D366]/35 hover:bg-[#25D366]/10",
        icon: ICONS.whatsapp,
      },
    ];

    return (
      <div className="flex flex-wrap items-center gap-2">
        {shareItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Bagikan ke ${item.name}`}
            title={item.name}
            className={`w-9 h-9 rounded-md border bg-white flex items-center justify-center transition ${item.className}`}
          >
            {item.icon}
          </a>
        ))}
      </div>
    );
  }

  const footerItems = [
    { name: "Facebook", href: "https://facebook.com", bg: "bg-[#3b5998]", icon: ICONS.facebook },
    { name: "X", href: "https://x.com", bg: "bg-[#0f172a]", icon: ICONS.x },
    { name: "TikTok", href: "https://www.tiktok.com/@dalohacom", bg: "bg-[#111827]", icon: ICONS.tiktok },
    { name: "Instagram", href: "https://instagram.com", bg: "bg-[#e1306c]", icon: ICONS.instagram },
    { name: "YouTube", href: "https://youtube.com", bg: "bg-[#ff0000]", icon: ICONS.youtube },
    { name: "RSS", href: "/rss.xml", bg: "bg-[#ee802f]", icon: ICONS.rss },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {footerItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={item.href.startsWith("http") ? "_blank" : undefined}
          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={item.name}
          title={item.name}
          className={`w-9 h-9 rounded-full text-white flex items-center justify-center hover:opacity-90 transition ${item.bg}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}