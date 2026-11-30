import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { Suspense, type ReactNode } from "react";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SelectionProvider } from "@/context/SelectionContext";
import { addons, company, faq, formulas, seo, serviceCities } from "@/content/site-data";
import "./globals.css";

// viewport-fit=cover : nécessaire pour respecter la zone sûre de l'iPhone
// (barre d'action mobile en bas d'écran).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(company.website),
  title: {
    default: seo.title,
    template: seo.titleTemplate,
  },
  description: seo.description,
  alternates: {
    canonical: company.website,
  },
  // L'aperçu GitHub Pages ne doit pas être indexé : seul le vrai domaine
  // (une fois en ligne sur Vercel) doit apparaître dans les résultats Google.
  robots:
    process.env.GITHUB_PAGES === "true"
      ? { index: false, follow: false }
      : { index: true, follow: true },
  openGraph: {
    title: seo.ogTitle,
    description: seo.description,
    url: company.website,
    siteName: company.name,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.ogTitle,
    description: seo.description,
  },
};

// Polices auto-hébergées par Next.js (next/font) : aucune requête externe à
// Google Fonts au chargement, et "display: swap" par défaut (texte visible
// immédiatement avec une police de secours, remplacée sans saut de mise en
// page une fois la police chargée).
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export default function RootLayout({ children }: { children: ReactNode }) {
  const allPrices = formulas.map((formula) => formula.priceFrom);
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  const areaServed = serviceCities.map((cityName) => ({ "@type": "City", name: cityName }));

  // Pas d'adresse postale ni d'aggregateRating : l'activité se déplace au
  // domicile du client (pas de local commercial), et nous n'affichons pas de
  // note moyenne fictive ici (les vrais avis sont listés dans la section Avis
  // et peuvent être consultés sur la fiche Google, voir "sameAs" ci-dessous).
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    name: company.name,
    description: seo.description,
    areaServed,
    telephone: company.phone,
    email: company.email,
    url: company.website,
    image: `${company.website}/images/logo/logo.jpg`,
    priceRange: `${minPrice}€–${maxPrice}€`,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "19:00",
    },
    founder: {
      "@type": "Person",
      name: "Mahé Biro",
      url: `${company.website}/#histoire`,
    },
    sameAs: [
      company.instagramUrl,
      ...(/^https?:\/\//.test(company.googleBusinessUrl) ? [company.googleBusinessUrl] : []),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Formules de nettoyage intérieur automobile",
      itemListElement: [
        ...formulas.map((formula) => ({
          "@type": "Offer",
          name: `Formule ${formula.name} — Nettoyage intérieur automobile à domicile`,
          description: `${formula.tagline}. Durée : ${formula.duration}. ${formula.features.join(", ")}.${
            formula.excluded?.length ? ` Non inclus : ${formula.excluded.map((e) => e.label).join(", ")}.` : ""
          }`,
          priceCurrency: "EUR",
          price: formula.priceFrom,
          url: `${company.website}/#formules`,
          areaServed,
        })),
        ...addons
          .filter((addon) => addon.active)
          .map((addon) => ({
            "@type": "Offer",
            name: `Supplément — ${addon.label}`,
            ...(addon.description ? { description: addon.description } : {}),
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "EUR",
              ...(addon.priceMax
                ? { minPrice: addon.price, maxPrice: addon.priceMax }
                : { price: addon.price }),
            },
            url: `${company.website}/#formules`,
          })),
      ],
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${outfit.variable}`}>
      <head>
        {/* Active les états de départ des animations (CSS) uniquement quand
            JavaScript est disponible : sans lui, tout le contenu reste visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <MotionProvider />
        <SelectionProvider>
          <Suspense>
            <Header />
          </Suspense>
          {children}
          <Suspense>
            <Footer />
          </Suspense>
        </SelectionProvider>
        <WhatsAppButton />
        <Suspense>
          <CookieConsent />
        </Suspense>
      </body>
    </html>
  );
}
