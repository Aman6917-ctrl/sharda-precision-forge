import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/PageIntro";
import EnquiryBand from "@/components/EnquiryBand";
import { company, inspectionTools, yearsInBusiness } from "@/data/site";
import workshopImage from "@/assets/shop-lathe.jpg";

const orderTypes = [
  {
    title: "Labour only",
    text: "You send the material — bar, plate, blocks or castings — and we charge only for the machining. Common for plants that keep their own stock.",
  },
  {
    title: "With material",
    text: "We buy the material, machine the part and quote one price. Easiest for one-off parts, replacements and small batches.",
  },
];

const commitments = [
  {
    title: "We check the first piece",
    text: "Before a batch runs, the first part is measured against your drawing. If something is unclear, we call you — we don't guess.",
  },
  {
    title: "Dates we can actually meet",
    text: "We quote a delivery date based on what is already on the machines. If it slips, you hear it from us first.",
  },
  {
    title: "Material you can trace",
    text: "When we supply the material, we tell you the grade we are using and buy it from known stockists in Nagpur.",
  },
  {
    title: "One point of contact",
    text: "The same person handles your quote, your questions and your delivery. No call centre.",
  },
];

const About = () => (
  <SiteLayout
    title="About"
    description={`${company.name}, P-14/4 MIDC Nagpur. Founded by ${company.founder}. Job-work machining and fabrication, labour-only or with material.`}
  >
    <PageIntro
      index="02"
      label="About"
      title={<>A job shop in Nagpur MIDC, {yearsInBusiness} years in.</>}
      lede={`${company.name} was founded by ${company.founder}. We machine and fabricate parts for manufacturers, automobile workshops and construction companies — to a drawing, or as per sample.`}
    />

    <section className="py-20 md:py-28">
      <div className="container grid gap-14 lg:grid-cols-12">
        <figure className="lg:col-span-7">
          <div className="photo aspect-[16/10]">
            <img src={workshopImage} alt="Lathe in the machining bay, with the day's diya lit" loading="lazy" className="object-[center_38%]" />
          </div>
          <figcaption className="label mt-3">The machining bay</figcaption>
        </figure>

        <div className="lg:col-span-5">
          <p className="label mb-5">Founder</p>
          <h2 className="text-[1.9rem] font-bold leading-tight md:text-[2.25rem]">{company.founder}</h2>
          <div className="mt-6 space-y-4 text-steel">
            <p>
              {company.founder} set up {company.name} at {company.address.line1}, in the middle of Nagpur&apos;s
              industrial area, to do job work for the plants and workshops around it.
            </p>
            <p>
              A lot of that work arrives as a sample rather than a drawing — a worn part, a bracket, a block that
              needs copying. We measure it, quote it and make it, whether that is one piece or a batch.
            </p>
            <p>
              Questions about your job go to the people who run the machines, so you get a straight answer about
              what is possible before any metal is cut.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Order types */}
    <section className="border-y border-rule bg-paper-2 py-20 md:py-24">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label mb-5">Ordering</p>
          <h2 className="text-[1.9rem] font-bold leading-tight md:text-[2.25rem]">Two ways to quote a job</h2>
          <p className="mt-5 max-w-[34ch] text-steel">Every quote says clearly which one it is.</p>
        </div>
        <div className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:col-span-8">
          {orderTypes.map((o) => (
            <div key={o.title} className="bg-paper p-6 md:p-8">
              <h3 className="text-[1.35rem] font-semibold">{o.title}</h3>
              <p className="mt-3 text-steel">{o.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Commitments */}
    <section className="py-20 md:py-28">
      <div className="container">
        <p className="label mb-5">How we work</p>
        <h2 className="max-w-[20ch] text-[1.9rem] font-bold leading-tight md:text-[2.25rem]">
          Four things customers can hold us to
        </h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {commitments.map((c, i) => (
            <div key={c.title} className="grid grid-cols-[2.5rem_1fr] border-t border-rule pt-6">
              <span className="label pt-1.5 text-signal">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[1.3rem] font-semibold">{c.title}</h3>
                <p className="mt-2 text-steel">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Inspection */}
    <section className="border-t border-rule py-20 md:py-24">
      <div className="container grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label mb-5">Inspection</p>
          <h2 className="text-[1.9rem] font-bold leading-tight md:text-[2.25rem]">What we measure with</h2>
          <p className="mt-5 max-w-[42ch] text-steel">
            Instruments are calibrated every year. A dimensional report can be supplied with any batch if you ask
            for it at the time of order.
          </p>
        </div>
        <ul className="font-mono text-[0.9rem] lg:col-span-7">
          {inspectionTools.map((tool) => (
            <li key={tool} className="flex items-center gap-4 border-b border-rule py-3.5 first:border-t">
              <span className="h-1.5 w-1.5 bg-ink" />
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <EnquiryBand />
  </SiteLayout>
);

export default About;
