import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import EnquiryBand from "@/components/EnquiryBand";
import { company, industries, process, services, yearsInBusiness } from "@/data/site";
import heroImage from "@/assets/shop-lathe-bay.jpg";
import workshopImage from "@/assets/shop-floor.jpg";

const facts = [
  { value: String(company.founded), label: "In business since" },
  { value: "± 0.01 mm", label: "Typical turned tolerance" },
  { value: "1 – 5,000", label: "Pieces per batch" },
  { value: "Same day", label: "Quote turnaround" },
];

const Index = () => (
  <SiteLayout description="Turning, milling, drilling, tapping and fabrication — to drawing or as per sample. Job shop at P-14/4 MIDC, Nagpur, serving manufacturers, automobile workshops and construction firms.">
    {/* Hero */}
    <section className="border-b border-rule">
      <div className="container grid gap-12 pb-12 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-20">
        <div className="flex flex-col lg:col-span-6 lg:pr-6">
          <p className="label mb-8 flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-signal" />
            Job-work machining · MIDC {company.address.city}
          </p>
          <h1 className="text-[2.75rem] font-bold leading-[0.98] sm:text-[4rem] lg:text-[4.6rem] xl:text-[5.25rem]">
            Parts turned, milled and drilled to your drawing.
          </h1>
          <p className="mt-8 max-w-[46ch] text-[1.08rem] leading-relaxed text-steel md:text-[1.15rem]">
            We are a {yearsInBusiness}-year-old machine shop making shafts, flanges, housings, fixtures and
            fabricated parts for factories, automobile workshops and construction firms in and around Nagpur.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn btn-primary">
              Request a quote <ArrowRight />
            </Link>
            <Link to="/machines" className="btn btn-outline">
              See our machines
            </Link>
          </div>
        </div>

        <figure className="lg:col-span-6">
          <div className="photo aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]">
            <img src={heroImage} alt="Heavy-duty lathes and bar stock on the shop floor at P-14/4 MIDC, Nagpur" />
          </div>
          <figcaption className="label mt-3">Fig. 1 — The lathe bay, P-14/4 MIDC</figcaption>
        </figure>
      </div>

      <dl className="container grid grid-cols-2 border-t border-rule lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.label}
            className={[
              "py-6 lg:py-8",
              i % 2 === 1 ? "border-l border-rule pl-5 lg:pl-8" : "",
              i === 2 ? "border-t border-rule lg:border-l lg:border-t-0 lg:pl-8" : "",
              i === 3 ? "border-t border-rule lg:border-t-0" : "",
            ].join(" ")}
          >
            <dt className="label">{f.label}</dt>
            <dd className="mt-2 font-display text-[1.6rem] font-semibold tracking-tight text-ink md:text-[2rem]">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    {/* Capabilities index */}
    <section className="py-20 md:py-28">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <p className="label mb-5">01 — Capabilities</p>
            <h2 className="text-[2.1rem] font-bold leading-[1.05] md:text-[2.6rem]">What we do on the shop floor</h2>
            <p className="mt-5 max-w-[38ch] text-steel">
              Most jobs use two or three of these together — a part is cut from bar, turned, then drilled and
              tapped before it leaves.
            </p>
            <Link to="/services" className="link mt-8 inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink">
              All services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <ol className="border-t border-ink lg:col-span-8">
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-rule">
              <Link
                to={`/services#${s.slug}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 gap-y-2 py-7 md:grid-cols-[3.5rem_1fr_11rem_2rem] md:gap-x-6 md:py-9"
              >
                <span className="label pt-2">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[1.5rem] font-semibold leading-tight transition-colors group-hover:text-navy-2 md:text-[1.85rem]">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[48ch] text-[0.97rem] text-steel">{s.summary}</p>
                </div>
                <dl className="col-start-2 font-mono text-[0.78rem] text-steel md:col-start-auto md:pt-2.5">
                  <dt className="sr-only">{s.specs[0].label}</dt>
                  <dd>
                    {s.specs[0].label}: <span className="text-ink">{s.specs[0].value}</span>
                  </dd>
                </dl>
                <ArrowUpRight className="col-start-3 row-start-1 mt-2 h-5 w-5 text-steel transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal md:col-start-4" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Workshop */}
    <section className="border-y border-rule bg-paper-2">
      <div className="grid lg:grid-cols-2">
        <div className="photo aspect-[16/10] lg:aspect-auto lg:min-h-[560px]">
          <img src={workshopImage} alt="Band saw, lathes and bench grinder on the shop floor" loading="lazy" />
        </div>
        <div className="flex items-center px-5 py-16 md:px-12 lg:px-16 xl:px-24">
          <div className="max-w-[34rem]">
            <p className="label mb-5">02 — The workshop</p>
            <h2 className="text-[2.1rem] font-bold leading-[1.05] md:text-[2.6rem]">
              A job shop in Nagpur MIDC, founded by {company.founder}.
            </h2>
            <div className="mt-6 space-y-4 text-steel">
              <p>
                Most work comes from the plants around us in MIDC: a part to copy from a sample, a batch of
                blocks to machine, slots to cut and holes to drill and tap. Labour-only on your material, or
                with material — your choice.
              </p>
              <p>
                The people you speak to are the people who run the machines. That makes it easy to ask
                questions before any metal is cut — and to get them answered.
              </p>
            </div>
            <Link to="/about" className="link mt-8 inline-flex items-center gap-2 font-medium text-ink">
              About the company <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Industries */}
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label mb-5">03 — Who we work for</p>
            <h2 className="max-w-[20ch] text-[2.1rem] font-bold leading-[1.05] md:text-[2.6rem]">
              Regular customers in three industries
            </h2>
          </div>
          <p className="max-w-[40ch] text-steel">
            Plus the odd one-off: a pump shaft for a farm, a press tool for a printer, a spare for a machine
            nobody makes anymore.
          </p>
        </div>

        <div className="grid border-t border-ink md:grid-cols-3">
          {industries.map((ind, i) => (
            <div
              key={ind.name}
              className={`border-b border-rule py-8 md:border-b-0 md:py-10 ${i > 0 ? "md:border-l md:pl-8" : ""} ${
                i < 2 ? "md:pr-8" : ""
              }`}
            >
              <h3 className="text-[1.35rem] font-semibold">{ind.name}</h3>
              <p className="mt-3 text-steel">{ind.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="grid-paper border-t border-rule py-20 md:py-28">
      <div className="container">
        <p className="label mb-5">04 — How an order works</p>
        <h2 className="max-w-[22ch] text-[2.1rem] font-bold leading-[1.05] md:text-[2.6rem]">
          From drawing to delivery, without the back-and-forth
        </h2>

        <ol className="mt-14 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <li key={step.title} className="bg-paper p-6 md:p-8">
              <span className="font-mono text-[0.8rem] text-signal">Step {i + 1}</span>
              <h3 className="mt-6 text-[1.3rem] font-semibold">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] text-steel">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <EnquiryBand />
  </SiteLayout>
);

export default Index;
