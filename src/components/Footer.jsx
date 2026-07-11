import { siteMeta, navLinks, footer } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="hairline py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#top" className="font-display text-lg text-ink">
          {siteMeta.name}
        </a>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-[12.5px] text-ink-soft hover:text-champagne transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-[12px] text-ink-soft/80">{footer.text}</p>
      </div>
    </footer>
  );
}
