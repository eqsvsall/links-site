export const PHONE_DISPLAY = "+62 857-8794-5663";
export const PHONE_E164 = "6285787945663";

export const WA_CHAT = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent("halo!")}`;

export type IconKey = "whatsapp" | "tiktok" | "instagram";

export type LinkCard = {
  no: string;
  title: string;
  sub: string;
  action: string;
  href: string;
  icon: IconKey;
  tile: string;
};

export const CARDS: LinkCard[] = [
  {
    no: "01",
    title: "whatsapp",
    sub: PHONE_DISPLAY,
    action: "chat langsung",
    href: WA_CHAT,
    icon: "whatsapp",
    tile: "#B5F2D0",
  },
  {
    no: "02",
    title: "instagram",
    sub: "@eqsvsall",
    action: "buka profil",
    href: "https://www.instagram.com/eqsvsall",
    icon: "instagram",
    tile: "#FFC8A2",
  },
  {
    no: "03",
    title: "tiktok",
    sub: "@cryvfbornn",
    action: "buka profil",
    href: "https://www.tiktok.com/@cryvfbornn",
    icon: "tiktok",
    tile: "#C8B6FF",
  },
];

export const NAV = [
  { label: "link", href: "#links" },
  { label: "alur", href: "#alur" },
  { label: "stack", href: "#stack" },
  { label: "kontak", href: "#kontak" },
];

export const STEPS = [
  { no: "1", title: "klik", text: "pilih platform yang lu mau, langsung kebuka di tab baru." },
  { no: "2", title: "ikuti", text: "follow biar nggak ketinggalan kabar terbaru dari gw." },
  { no: "3", title: "ngobrol", text: "ada yang mau ditanyain atau diajak kerja bareng? chat aja lewat whatsapp." },
];

export const ALIASES = "pajii • pajiixall • eqsvsall";
