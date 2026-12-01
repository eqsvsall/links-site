import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--f-grotesk",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--f-space-mono",
  display: "swap",
});

const TITLE = "eqsvsall · semua link di satu tempat";
const DESC = "WhatsApp, Instagram, dan TikTok eqsvsall di satu halaman. Pilih satu, langsung terhubung.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  icons: { icon: "/icon.svg" },
  openGraph: { title: TITLE, description: DESC, type: "website", locale: "id_ID" },
};

export const viewport: Viewport = {
  themeColor: "#F6F1E7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${grotesk.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#links">
          lewati ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
