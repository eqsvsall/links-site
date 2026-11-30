export const PHONE_DISPLAY = "+62 857-8794-5663";
export const PHONE_E164 = "6285787945663";

export const WA_CHAT = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent("halo!")}`;

export type IconKey = "whatsapp" | "tiktok" | "instagram";

export type LinkCard = {
  no: string;
  title: string;
  sub: string;
  href: string;
  icon: IconKey;
  tile: string;
};

export const CARDS: LinkCard[] = [
  {
    no: "01",
    title: "whatsapp",
    sub: "chat langsung",
    href: WA_CHAT,
    icon: "whatsapp",
    tile: "#B5F2D0",
  },
  {
    no: "02",
    title: "instagram",
    sub: "@eqsvsall",
    href: "https://www.instagram.com/eqsvsall",
    icon: "instagram",
    tile: "#FFC8A2",
  },
  {
    no: "03",
    title: "tiktok",
    sub: "@cryvfbornn",
    href: "https://www.tiktok.com/@cryvfbornn",
    icon: "tiktok",
    tile: "#C8B6FF",
  },
];
