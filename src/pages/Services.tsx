import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/PageIntro";
import EnquiryBand from "@/components/EnquiryBand";
import { otherServices, services } from "@/data/site";

const Services = () => (
  <SiteLayout
    title="Services"
    description="Lathe work, CNC milling, drilling, cutting and fabrication. Capacities, tolerances and materials for each process."
  >
    <PageIntro
      index="03"
      label="Services"
      title="Machining and fabrication, to drawing."
      lede="Send us a drawing, a sketch with dimensions or the old part. We work in mild steel, alloy steel, stainless, aluminium, brass and cast iron."
      aside={
        <nav aria-label="Services on this page" className="border-t border-ink">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              to={{ hash: s.slug }}
              className="flex items-center justify-between border-b border-rule py-3 text-[0.95rem] text-steel transition-colors hover:text-ink"
            >
              <span>
                <span className="label mr-3">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </span>
              <span aria-hidden="true">↓</span>
            </Link>
          ))}
        </nav>
      }
    />

    {services.map((s, i) => (
      <section key={s.slug} id={s.slug} className="border-b border-rule py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <figure className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""}`}>
            <div className="photo aspect-[4/3] lg:aspect-square">
              <img src={s.image} alt={s.title} loading="lazy" />
            </div>
          </figure>

          <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
            <p className="label mb-4">
              <span className="text-signal">{String(i + 1).padStart(2, "0")}</span> / {String(services.length).padStart(2, "0")}
            </p>
            <h2 className="text-[2.1rem] font-bold leading-[1.05] md:text-[2.75rem]">{s.title}</h2>
            <p className="mt-5 max-w-[58ch] text-[1.05rem] leading-relaxed text-steel">{s.description}</p>

            <dl className="mt-10 grid grid-cols-3 border-y border-ink">
              {s.specs.map((spec, j) => (
                <div key={spec.label} className={`py-4 ${j > 0 ? "border-l border-rule pl-4" : ""}`}>
                  <dt className="label">{spec.label}</dt>
                  <dd className="mt-1.5 font-mono text-[0.92rem] text-ink md:text-[1rem]">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="label mb-3 mt-10">Operations</h3>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {s.operations.map((op) => (
                <li key={op} className="flex items-center gap-3 border-b border-rule py-2.5 text-[0.97rem]">
                  <span className="h-px w-3 bg-ink" />
                  {op}
                </li>
              ))}
            </ul>

            <Link
              to={`/contact?service=${s.slug}#enquiry`}
              className="link mt-10 inline-flex items-center gap-2 font-medium text-ink">
              Ask about {s.title.toLowerCase()} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    ))}

    <section className="py-20 md:py-24">
      <div className="container grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label mb-5">Also</p>
          <h2 className="text-[1.9rem] font-bold leading-tight md:text-[2.25rem]">Other work we take on</h2>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
          {otherServices.map((item) => (
            <li key={item} className="border-b border-rule py-4 text-[1.02rem] first:border-t sm:[&:nth-child(2)]:border-t">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <EnquiryBand />
  </SiteLayout>
);

export default Services;
