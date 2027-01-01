import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";

const sections = [
  { title: "Explore", items: [
    ["Study destinations", "/#destinations"], ["Interactive globe", "/#globe"],
    ["Your study journey", "/#journey"], ["Student stories", "/#stories"],
  ] },
  { title: "Get support", items: [
    ["Our services", "/services"], ["Test preparation", "/test-prep"],
    ["Visa support", "/services#visa-processing"], ["Book a consultation", "/book"],
  ] },
];

export default function Footer() {
  const { contact, social } = company;
  return (
    <footer className="bg-[#09254a] pb-[calc(64px+env(safe-area-inset-bottom))] text-[13px] font-medium text-[#c1d4ec] lg:pb-0">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-10 sm:gap-8 lg:grid-cols-[1.6fr_1fr_1fr_1.25fr] lg:py-14">
          <div className="col-span-2 sm:col-span-1 sm:row-span-2 lg:row-auto">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="TIE Nepal home">
              <Image src="/gallery/tie-logo.png" alt="" width={52} height={52} className="size-[52px] rounded-2xl bg-white p-1" />
              <span><strong className="block font-display text-xl tracking-tight text-white">TIE Nepal</strong>Target International Education</span>
            </Link>
            <p className="mt-4 max-w-[260px] leading-relaxed">Helping students in Nepal plan their studies abroad since {company.foundedYear}.</p>
            <div className="mt-5 flex gap-4 font-semibold text-white">
              {[["Facebook", social.facebook], ["Instagram", social.instagram]].map(([title, url]) => (
                <a className="inline-flex items-center gap-1 hover:underline" key={url} href={url} rel="noopener noreferrer" target="_blank">{title}<ArrowUpRight size={14} /></a>
              ))}
            </div>
          </div>
          {sections.map(({ title, items }) => (
            <div key={title}>
              <h2 className="mb-4 font-display text-base font-semibold text-white">{title}</h2>
              <ul className="space-y-3">{items.map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
              ))}</ul>
            </div>
          ))}
          <div className="col-span-2 space-y-3 sm:col-span-1">
            <h2 className="mb-4 font-display text-base font-semibold text-white">Contact us</h2>
            <p className="flex gap-2"><MapPin size={17} className="shrink-0" />{company.location}</p>
            <a className="flex gap-2 hover:text-white" href={"tel:" + contact.telMobile}><Phone size={16} />{contact.mobile}</a>
            <a className="flex gap-2 hover:text-white" href={"tel:" + contact.telPrimary}><Phone size={16} />{contact.landlinePrimary}</a>
            <a className="flex gap-2 hover:text-white" href={"mailto:" + contact.email}><Mail size={16} />{contact.email}</a>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-white/15 py-6 text-xs">
          <span>© {new Date().getFullYear()} Target International Education</span>
          <div className="flex gap-5"><Link href="/#about">About us</Link><Link href="/#why">Credentials</Link></div>
        </div>
      </div>
    </footer>
  );
}
