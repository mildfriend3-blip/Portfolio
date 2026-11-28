import { nav, site } from "@/content/site";

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__brand" href="#top">
        <span className="nav__dot" aria-hidden="true" />
        {site.alias}
      </a>
      <nav className="nav__links" aria-label="Sections">
        {nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
