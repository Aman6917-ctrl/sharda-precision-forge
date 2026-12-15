import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { company } from "@/data/site";

/** schema.org data so search engines show the right name, address and phone for the business. */
const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  url: company.siteUrl,
  description: company.tagline,
  founder: { "@type": "Person", name: company.founder },
  foundingDate: String(company.founded),
  telephone: company.phone.tel,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.line1,
    addressLocality: company.address.city,
    postalCode: company.address.pin,
    addressRegion: company.address.state,
    addressCountry: "IN",
  },
  openingHours: "Mo-Sa 09:00-18:00",
});

type SiteLayoutProps = {
  title?: string;
  description?: string;
  children: React.ReactNode;
};

/**
 * On every navigation: scroll to the #hash target if there is one (e.g. /services#milling),
 * otherwise back to the top. Keyed on location.key so clicking the link for the page you are
 * already on (logo, nav item) also takes you back to the top.
 */
const useScrollOnNavigate = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const id = hash ? decodeURIComponent(hash.slice(1)) : "";
    // Wait a frame so the new page has laid out before measuring.
    const frame = requestAnimationFrame(() => {
      const target = id ? document.getElementById(id) : null;
      if (target) {
        target.scrollIntoView({ block: "start" });
        if (id === "main") target.focus({ preventScroll: true });
      } else {
        window.scrollTo({ top: 0, left: 0 });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
};

const SiteLayout = ({ title, description, children }: SiteLayoutProps) => {
  useScrollOnNavigate();
  const { pathname } = useLocation();
  const canonical = company.siteUrl + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""));

  return (
    <>
      <Helmet>
        <title>{title ? `${title} — Sharda Engineering Works` : "Sharda Engineering Works — Machining & fabrication, MIDC Nagpur"}</title>
        {description && <meta name="description" content={description} />}
        <link rel="canonical" href={canonical} />
        <meta property="og:url" content={canonical} />
        <script type="application/ld+json">{structuredData}</script>
      </Helmet>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default SiteLayout;
