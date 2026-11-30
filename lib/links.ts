export const PHONE_DISPLAY = "+62 857-8794-5663";
export const PHONE_E164 = "6285787945663";

export const WA_CHAT = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent("Halo!")}`;

export type IconKey = "whatsapp" | "tiktok" | "instagram";

export type LinkCard = {
  no: string;
  title: string;
  sub: string;
  href: string;
  icon: IconKey;
  tile: string; // warna kotak ikon
};

export const CARDS: LinkCard[] = [
  {
    no: "01",
    title: "WhatsApp Channel",
    sub: "Info & update terbaru",
    href: "https://whatsapp.com/channel/0029VbDfCgTKbYMQYjYulF40",
    icon: "whatsapp",
    tile: "#B5F2D0",
  },
  {
    no: "02",
    title: "TikTok",
    sub: "@cryvfbornn",
    href: "https://www.tiktok.com/@cryvfbornn",
    icon: "tiktok",
    tile: "#C8B6FF",
  },
  {
    no: "03",
    title: "Instagram",
    sub: "@eqsvsall",
    href: "https://www.instagram.com/eqsvsall",
    icon: "instagram",
    tile: "#FFC8A2",
  },
];
