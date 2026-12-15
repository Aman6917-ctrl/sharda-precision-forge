import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { company, whatsappLink } from "@/data/site";

/** Closing call-to-action shown at the end of most pages. */
const EnquiryBand = () => (
  <section className="bg-navy text-paper">
    <div className="container grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className="label mb-5 text-paper/55">Enquiries</p>
        <h2 className="text-[2.1rem] font-bold leading-[1.05] text-paper sm:text-[2.75rem]">
          Have a drawing or a sample part? Send it over for a price.
        </h2>
        <p className="mt-5 max-w-[50ch] text-paper/70">
          Tell us the material, quantity and when you need it. We usually reply the same working day.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
        <Link to="/contact" className="btn btn-light">
          Request a quote <ArrowRight />
        </Link>
        <a
          href={whatsappLink("Hello, I'd like a quote. I'm attaching the drawing.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost-light"
        >
          Send on WhatsApp
        </a>
      </div>

      <dl className="grid grid-cols-1 gap-6 border-t border-paper/15 pt-8 text-[0.95rem] sm:grid-cols-3 lg:col-span-12">
        <div>
          <dt className="label mb-1.5 text-paper/45">Phone</dt>
          <dd>
            <a href={`tel:${company.phone.tel}`} className="block hover:underline">
              {company.phone.display}
            </a>
            <a href={`tel:${company.altPhone.tel}`} className="block hover:underline">
              {company.altPhone.display}
            </a>
          </dd>
        </div>
        <div>
          <dt className="label mb-1.5 text-paper/45">Email</dt>
          <dd>
            <a href={`mailto:${company.email}`} className="break-all hover:underline">
              {company.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="label mb-1.5 text-paper/45">Workshop</dt>
          <dd>
            {company.address.line1}, {company.address.city}
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

export default EnquiryBand;
