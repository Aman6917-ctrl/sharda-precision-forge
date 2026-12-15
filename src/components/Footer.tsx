import { Link } from "react-router-dom";
import { company, navLinks, services } from "@/data/site";
import Logo from "@/components/Logo";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper/75">
      <div className="container pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo inverted />
            <p className="mt-6 max-w-xs text-[0.94rem] leading-relaxed">
              {company.tagline}. Job-work machining and fabrication for industry in and around Nagpur.
              Founded by {company.founder}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-[1fr_1.35fr_1fr_0.6fr] md:col-span-8">
            <FooterCol title="Workshop">
              <address className="not-italic leading-relaxed">
                {company.address.line1}
                <br />
                {company.address.city} {company.address.pin}
                <br />
                {company.address.state}
              </address>
              <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-paper hover:underline">
                Directions ↗
              </a>
            </FooterCol>

            <FooterCol title="Contact">
              <ul className="space-y-2">
                <li>
                  <a href={`tel:${company.phone.tel}`} className="text-paper hover:underline">
                    {company.phone.display}
                  </a>
                </li>
                <li>
                  <a href={`tel:${company.altPhone.tel}`} className="text-paper hover:underline">
                    {company.altPhone.display}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${company.email}`} className="hover:text-paper [overflow-wrap:anywhere]">
                    {company.email}
                  </a>
                </li>
              </ul>
            </FooterCol>

            <FooterCol title="Services">
              <ul className="space-y-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services#${s.slug}`} className="hover:text-paper">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterCol>

            <FooterCol title="Site">
              <ul className="space-y-2">
                {navLinks.map((l) => (
                  <li key={l.path}>
                    <Link to={l.path} className="hover:text-paper">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterCol>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 pb-14 sm:pb-0 sm:pr-36 border-t border-paper/15 pt-6 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {company.name}
          </span>
          <span>
            {company.hours.map((h) => `${h.days} ${h.time}`).join(" · ")}
          </span>
        </div>
      </div>
    </footer>
  );
};

const FooterCol = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="text-[0.9rem]">
    <h2 className="mb-4 font-mono text-[0.7rem] font-normal uppercase tracking-[0.08em] text-paper/45">{title}</h2>
    {children}
  </div>
);

export default Footer;
