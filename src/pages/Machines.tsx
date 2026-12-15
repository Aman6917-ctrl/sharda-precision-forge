import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/PageIntro";
import EnquiryBand from "@/components/EnquiryBand";
import { getService, machines, otherEquipment } from "@/data/site";

const Machines = () => {
  const totalMachines = machines.reduce((n, m) => n + m.qty, 0) + otherEquipment.reduce((n, e) => n + e.qty, 0);

  return (
    <SiteLayout
      title="Machines"
      description="Machine list with capacities: CNC turning centre, vertical machining centre, radial drill, bandsaw, conventional lathes, grinding and welding."
    >
      <PageIntro
        index="04"
        label="Machines"
        title="The machine list."
        lede="What is on the shop floor today, with the capacities that matter when you are deciding whether a part will fit. All machines are maintained in-house."
        aside={
          <dl className="grid grid-cols-2 border-y border-ink">
            <div className="py-4">
              <dt className="label">Machines</dt>
              <dd className="mt-1 font-display text-[2rem] font-semibold text-ink">{totalMachines}</dd>
            </div>
            <div className="border-l border-rule py-4 pl-5">
              <dt className="label">CNC</dt>
              <dd className="mt-1 font-display text-[2rem] font-semibold text-ink">2</dd>
            </div>
          </dl>
        }
      />

      <section className="py-16 md:py-24">
        <div className="container space-y-16 md:space-y-24">
          {machines.map((m, i) => (
            <article key={m.model} className="grid gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="photo aspect-[4/3] lg:col-span-5 lg:aspect-[5/4]">
                <img src={m.image} alt={`${m.name}, ${m.model}`} loading="lazy" />
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-4">
                  <p className="label">
                    M-{String(i + 1).padStart(2, "0")} · {m.model}
                  </p>
                  <p className="label">Qty {m.qty}</p>
                </div>
                <h2 className="mt-6 text-[2rem] font-bold leading-tight md:text-[2.5rem]">{m.name}</h2>
                <p className="mt-4 max-w-[54ch] text-steel">{m.note}</p>

                <table className="mt-8 w-full text-left text-[0.95rem]">
                  <caption className="sr-only">{m.name} specifications</caption>
                  <tbody>
                    {m.specs.map((spec) => (
                      <tr key={spec.label} className="border-b border-rule first:border-t">
                        <th scope="row" className="py-3 pr-4 font-normal text-steel">
                          {spec.label}
                        </th>
                        <td className="py-3 text-right font-mono text-ink">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem] font-medium">
                  <Link to={`/services#${m.service}`} className="link inline-flex items-center gap-2 text-ink">
                    {getService(m.service)?.title} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/contact?service=${m.service}#enquiry`}
                    className="link inline-flex items-center gap-2 text-ink"
                  >
                    Quote for a job on this machine <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-rule bg-paper-2 py-20 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label mb-5">Supporting equipment</p>
            <h2 className="text-[1.9rem] font-bold leading-tight md:text-[2.25rem]">Conventional, grinding and welding</h2>
            <p className="mt-5 max-w-[36ch] text-steel">
              Used for repairs, one-offs, finishing and the fabrication bay.
            </p>
          </div>

          <table className="w-full text-left lg:col-span-8">
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="label pb-3 font-normal">
                  Equipment
                </th>
                <th scope="col" className="label pb-3 text-right font-normal">
                  Qty
                </th>
              </tr>
            </thead>
            <tbody>
              {otherEquipment.map((e) => (
                <tr key={e.name} className="border-b border-rule">
                  <td className="py-3.5 text-[1rem]">{e.name}</td>
                  <td className="py-3.5 text-right font-mono">{e.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <EnquiryBand />
    </SiteLayout>
  );
};

export default Machines;
