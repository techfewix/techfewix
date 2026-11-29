import { Link } from "react-router";
import Logo from "./Logo";
import { nav, services } from "../data";
import { socials } from "../icons";
import { wrap } from "./ui";

const h = "mb-3.5 font-display text-[13px] font-medium uppercase tracking-[.12em] text-a2";

export default function Footer() {
  return (
    <footer className="border-t border-line pb-8 pt-14">
      <div className={wrap}>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[34ch] text-[15px] text-mute">IT consultancy crafting fast, scalable websites, apps and software for ambitious businesses.</p>
          </div>
          <div>
            <h2 className={h}>Services</h2>
            <ul className="space-y-2 text-[15px] text-mute">
              {services.slice(0, 4).map((s) => <li key={s.title}><Link to="/services" className="hover:text-ink">{s.title}</Link></li>)}
            </ul>
          </div>
          <nav aria-label="Footer">
            <h2 className={h}>Navigate</h2>
            <ul className="space-y-2 text-[15px] text-mute">
              {nav.map(([l, to]) => <li key={to}><Link to={to} className="hover:text-ink">{l}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2 className={h}>Social</h2>
            <div className="flex gap-3 text-mute">
              {socials.map(({ name, Icon, href }) => (
                <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer me" className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-a2 hover:text-a2">
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-11 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm text-mute">
          <span>© {new Date().getFullYear()} Techfewix. All rights reserved.</span>
          <span className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-ink">Privacy Policy</Link>
            <Link to="/terms-of-use" className="hover:text-ink">Terms &amp; Conditions</Link>
            </span>
        </div>
      </div>
    </footer>
  );
}
