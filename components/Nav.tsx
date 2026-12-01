import { FaWhatsapp } from "react-icons/fa6";
import { NAV, WA_CHAT } from "@/lib/links";

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="eqsvsall, ke atas">
          <i aria-hidden="true">v</i>
          <span>eqsvsall</span>
        </a>
        <nav className="nav-links" aria-label="navigasi utama">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-sm green" href={WA_CHAT} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp aria-hidden="true" />
          chat gw
        </a>
      </div>
    </header>
  );
}
