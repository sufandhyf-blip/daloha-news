import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DALOHA.com | Pendidikan, Lingkungan, Wisata",
    template: "%s | DALOHA.com",
  },
  description:
    "Portal berita dan jurnalistik DALOHA.com dari Kabupaten Pulau Morotai, Maluku Utara — menyajikan informasi pendidikan, lingkungan, dan wisata.",
  icons: {
    icon: "/logo-daloha.png",
    shortcut: "/logo-daloha.png",
    apple: "/logo-daloha.png",
  },metadataBase: new URL("https://daloha-news.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "DALOHA.com | Pendidikan, Lingkungan, Wisata",
    description:
      "Menyajikan fakta dan mengawal suara publik di Maluku Utara bersama DALOHA.com.",
    siteName: "DALOHA.com",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/logo-daloha.png",
        alt: "Logo DALOHA.com",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<html lang="id">
      <body className="antialiased bg-white text-slate-900">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "NewsMediaOrganization",
                name: "DALOHA",
                legalName: "PT. DALOHA MEDIA DIGITAL",
                url: "https://daloha-news.vercel.app",
                logo: "https://daloha-news.vercel.app/logo-daloha.png",
              }),
            }}
          />
          {children}</body>
    </html>
  );
}
