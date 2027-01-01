import Link from "next/link";
import { ArrowUpRight, Compass, GraduationCap, LifeBuoy, PlaneTakeoff, ShieldCheck, University } from "lucide-react";

const services = [
  { title: "Career counselling", description: "Match your subjects, interests and budget to a course.", href: "/services#career-counselling", Icon: Compass },
  { title: "Test preparation", description: "Compare English tests, admission exams and Japanese classes.", href: "/test-prep", Icon: GraduationCap },
  { title: "University applications", description: "Shortlist universities and prepare documents for each deadline.", href: "/services#university-applications", Icon: University },
  { title: "Visa support", description: "Review your evidence and practise interview questions.", href: "/services#visa-processing", Icon: ShieldCheck },
  { title: "Before you fly", description: "Plan your accommodation, airport transfer and first week.", href: "/services#pre-departure", Icon: PlaneTakeoff },
  { title: "Ongoing support", description: "Stay in touch with your counsellor while you study abroad.", href: "/services#ongoing-support", Icon: LifeBuoy },
];

export default function Services() {
  return (
    <section id="services" className="section bg-white text-[#0b2953]">
      <div className="container-x">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-[#0957bf]">Our services</p>
            <h2 className="font-display text-3xl font-bold tracking-[-.05em] sm:text-[42px] sm:leading-tight">What can we help you with?</h2>
          </div>
          <Link href="/services" className="inline-flex items-center gap-1 text-sm font-bold text-[#0759c6] hover:underline">All services <ArrowUpRight size={17} /></Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.map(({ title, description, href, Icon }) => (
            <Link href={href} key={title} className="group relative flex items-start gap-3 rounded-[22px] border border-[#dce9f7] bg-[#f8fbff] p-4 transition-colors hover:border-[#92beff] hover:bg-[#eff6ff] sm:flex-col sm:gap-5 sm:p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#e2efff] text-[#0a5fcf] transition-colors group-hover:bg-[#0962db] group-hover:text-white sm:size-12"><Icon size={23} /></span>
              <div className="pr-4 sm:pr-0">
                <h3 className="font-display text-base font-semibold tracking-[-.035em] sm:text-xl">{title}</h3>
                <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#465f7c] sm:text-sm">{description}</p>
              </div>
              <ArrowUpRight className="absolute right-4 top-4 text-[#366ca6] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:right-7 sm:top-7" size={19} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
