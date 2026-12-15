import { cn } from "@/lib/utils";

type PageIntroProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
};

/** Top section of every inner page: numbered label, heading, lede, optional aside. */
const PageIntro = ({ index, label, title, lede, aside, className }: PageIntroProps) => (
  <section className={cn("border-b border-rule", className)}>
    <div className="container grid gap-10 pb-14 pt-14 md:pb-20 md:pt-20 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <p className="label mb-6 flex items-center gap-3">
          <span className="text-signal">{index}</span>
          <span className="h-px w-8 bg-rule" />
          {label}
        </p>
        <h1 className="max-w-[16ch] text-[2.6rem] font-bold leading-[1.02] sm:text-[3.5rem] lg:text-[4.25rem]">{title}</h1>
        <p className="mt-7 max-w-[56ch] text-[1.08rem] leading-relaxed text-steel md:text-[1.15rem]">{lede}</p>
      </div>
      {aside && <div className="self-end lg:col-span-4">{aside}</div>}
    </div>
  </section>
);

export default PageIntro;
