import Link from "next/link";
import { company } from "@/content/site-data";
import { BLOG_CATEGORIES } from "@/content/blog-categories";
import { villes } from "@/content/villes";
import { Container } from "./ui/Container";

const footerLinks = [
  { href: "#top", label: "Accueil" },
  { href: "#formules", label: "Formules" },
  { href: "#reservation", label: "Réservation" },
  { href: "#galerie", label: "Réalisations" },
  { href: "#avis", label: "Avis" },
  { href: "#histoire", label: "À propos" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const villeLinks = villes.map((ville) => ({
  href: `/nettoyage-voiture-${ville.slug}`,
  label: ville.nom,
}));

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] pb-[calc(76px+env(safe-area-inset-bottom))] text-neutral-300 md:pb-0">
      <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold text-white">{company.name}</p>
          <p className="mt-2 text-sm">{company.activity}</p>
          <p className="mt-1 text-sm text-sky-300">{company.slogan}</p>
          <p className="mt-1 text-sm">{company.zone}</p>
          <p className="mt-3 text-sm">Horaires d&apos;intervention : {company.hours}</p>
          <p className="mt-1 text-sm">{company.travelFees}.</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Navigation
          </p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-underline transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/zone-intervention" className="link-underline transition-colors hover:text-white">
                Zone d&apos;intervention
              </Link>
            </li>
            <li>
              <Link href="/blog" className="link-underline transition-colors hover:text-white">
                Blog &amp; conseils
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales" className="link-underline transition-colors hover:text-white">
                Mentions légales
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Zone desservie
          </p>
          <ul className="space-y-2 text-sm">
            {villeLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link-underline transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Blog
          </p>
          <ul className="space-y-2 text-sm">
            {BLOG_CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/blog/categorie/${cat.slug}`}
                  className="link-underline transition-colors hover:text-white"
                >
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={company.phoneHref} className="flex items-center gap-2 transition-colors hover:text-white">
                <PhoneIcon /> {company.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <MailIcon /> {company.email}
              </a>
            </li>
            <li>
              <a
                href={company.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <InstaIcon /> {company.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>
            © {year} {company.name}. Tous droits réservés.
          </p>
          <Link href="/mentions-legales" className="hover:text-white">
            Mentions légales
          </Link>
        </Container>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 5c0 8.284 6.716 15 15 15l3-3-5-4-2 2c-2.5-1-4.5-3-5.5-5.5l2-2-4-5-3 3z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
    </svg>
  );
}

function InstaIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
