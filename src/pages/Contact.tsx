import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/PageIntro";
import { company, getService, services, whatsappLink } from "@/data/site";

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  quantity: string;
  message: string;
};

const emptyForm: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: "",
  quantity: "",
  message: "",
};

/** Turns the form into a plain-text enquiry, used for both WhatsApp and email. */
const composeEnquiry = (f: FormState) => {
  const lines = [`Enquiry from ${f.name}${f.company ? `, ${f.company}` : ""}`];
  const service = getService(f.service);
  if (service) lines.push(`Work: ${service.title}`);
  if (f.quantity) lines.push(`Quantity: ${f.quantity}`);
  lines.push("", f.message.trim(), "", `Phone: ${f.phone}`);
  if (f.email) lines.push(`Email: ${f.email}`);
  return lines.join("\n");
};

const Contact = () => {
  const [searchParams] = useSearchParams();
  // ?service=milling (from the Services / Machines pages) preselects the type of work.
  const requestedService = getService(searchParams.get("service"))?.slug ?? "";
  const [form, setForm] = useState<FormState>({ ...emptyForm, service: requestedService });

  useEffect(() => {
    if (requestedService) setForm((f) => ({ ...f, service: requestedService }));
  }, [requestedService]);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const sendWhatsApp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(whatsappLink(composeEnquiry(form)), "_blank", "noopener,noreferrer");
  };

  const sendEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
    const formEl = e.currentTarget.form;
    if (formEl && !formEl.reportValidity()) return;
    const subject = encodeURIComponent(`Enquiry — ${getService(form.service)?.title ?? "machining"} — ${form.name}`);
    window.location.href = `mailto:${company.salesEmail}?subject=${subject}&body=${encodeURIComponent(composeEnquiry(form))}`;
  };

  return (
    <SiteLayout
      title="Contact"
      description={`Request a quote for machining or fabrication. Call ${company.phone.display}, WhatsApp, or visit the workshop in ${company.address.line1}, ${company.address.city}.`}
    >
      <PageIntro
        index="05"
        label="Contact"
        title="Send us the job."
        lede="A drawing is best, but a photo of the part with a few dimensions is enough to get started. We reply the same working day."
      />

      <section className="py-16 md:py-24">
        <div className="container grid gap-16 lg:grid-cols-12">
          {/* Form */}
          <form id="enquiry" onSubmit={sendWhatsApp} className="lg:col-span-7">
            <h2 className="text-[1.6rem] font-bold">Enquiry</h2>
            <p className="mt-2 text-[0.95rem] text-steel">
              Fields marked <span className="text-signal">*</span> are required. Drawings can be attached once the
              chat or email opens.
            </p>

            <div className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              <Field label="Your name" name="name" required value={form.name} onChange={update} autoComplete="name" />
              <Field label="Company" name="company" value={form.company} onChange={update} autoComplete="organization" />
              <Field
                label="Phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={update}
                autoComplete="tel"
                inputMode="tel"
                placeholder="+91"
              />
              <Field label="Email" name="email" type="email" value={form.email} onChange={update} autoComplete="email" />

              <div>
                <label htmlFor="service" className="label mb-2 block">
                  Type of work
                </label>
                <select id="service" name="service" value={form.service} onChange={update} className="field appearance-none bg-[length:12px] bg-[right_0.9rem_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23525c69' stroke-width='1.5'/%3E%3C/svg%3E\")" }}>
                  <option value="">Not sure / several</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <Field label="Quantity" name="quantity" value={form.quantity} onChange={update} placeholder="e.g. 50 pcs" />

              <div className="sm:col-span-2">
                <label htmlFor="message" className="label mb-2 block">
                  Job details <span className="text-signal">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={update}
                  placeholder="Part, material, key dimensions or tolerances, and when you need it."
                  className="field resize-y"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="btn btn-primary">
                Send on WhatsApp
              </button>
              <button type="button" onClick={sendEmail} className="btn btn-outline">
                Send by email
              </button>
            </div>
          </form>

          {/* Details */}
          <aside className="lg:col-span-5">
            <dl className="border-t border-ink">
              <Detail term="Phone">
                <a href={`tel:${company.phone.tel}`} className="link block text-ink">
                  {company.phone.display}
                </a>
              </Detail>
              <Detail term="Email">
                <a href={`mailto:${company.email}`} className="link block break-all text-ink">
                  {company.email}
                </a>
                <a href={`mailto:${company.salesEmail}`} className="mt-1 block break-all text-steel hover:text-ink">
                  {company.salesEmail} (quotes)
                </a>
              </Detail>
              <Detail term="Workshop">
                <address className="not-italic text-ink">
                  {company.name}
                  <br />
                  {company.address.line1}
                  <br />
                  {company.address.city} {company.address.pin}, {company.address.state}
                </address>
                <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block text-ink">
                  Open in Google Maps ↗
                </a>
              </Detail>
              <Detail term="Hours">
                <table className="w-full max-w-xs">
                  <tbody>
                    {company.hours.map((h) => (
                      <tr key={h.days}>
                        <th scope="row" className="py-0.5 pr-6 text-left font-normal text-steel">
                          {h.days}
                        </th>
                        <td className="py-0.5 font-mono text-[0.92rem] text-ink">{h.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Detail>
            </dl>
          </aside>
        </div>
      </section>

      <section className="border-t border-rule">
        <iframe
          src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapsQuery)}&output=embed`}
          className="block h-[380px] w-full grayscale-[0.6]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Map showing ${company.name}`}
        />
      </section>
    </SiteLayout>
  );
};

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string };

const Field = ({ label, name, required, ...rest }: FieldProps) => (
  <div>
    <label htmlFor={name} className="label mb-2 block">
      {label} {required && <span className="text-signal">*</span>}
    </label>
    <input id={name} name={name} required={required} className="field" {...rest} />
  </div>
);

const Detail = ({ term, children }: { term: string; children: React.ReactNode }) => (
  <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-6">
    <dt className="label pt-1">{term}</dt>
    <dd className="text-[0.98rem]">{children}</dd>
  </div>
);

export default Contact;
