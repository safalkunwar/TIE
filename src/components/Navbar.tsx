"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useNavigation } from "@/hooks/useNavigation";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { company } from "@/data/company";
import DestinationsDropdown from "./DestinationsDropdown";
import CountryFlag from "./ui/CountryFlag";

const links = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/#destinations" },
  { label: "About", href: "/#about" },
  { label: "Test Prep", href: "/test-prep" },
  { label: "Services", href: "/services" },
  { label: "Stories", href: "/#stories" },
];

type Place = { name: string; flag: string; slug: string };

export default function Navbar({ countries }: { countries: Place[] }) {
  const { path, current } = useNavigation();
  const home = path === "/" ? "/#top" : "/";
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = panel.current;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => dialog?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[60] border-b border-[#112f5c12] bg-white/95 text-[#0b2953] shadow-[0_2px_16px_#15477d08] backdrop-blur-lg">
      <nav aria-label="Main" className="container-x flex h-[67px] items-center justify-between lg:h-[75px]">
        <Link href={home} className="flex min-w-0 items-center gap-2.5" aria-label="TIE Nepal home">
          <Image src="/gallery/tie-logo.png" alt="" width={60} height={60} priority className="size-12 object-contain lg:size-[58px]" />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-[-.035em] lg:text-xl">TIE Nepal</span>
            <span className="text-[10px] font-semibold text-[#49617c] max-[350px]:hidden sm:text-[11px]">Target International Education</span>
          </span>
        </Link>
        <ul className="hidden h-full items-stretch gap-5 text-sm font-semibold lg:flex xl:gap-8">
          {links.map(({ label, href }) => {
            const dropdown = label === "Destinations";
            const active = current === href;
            const style = "relative flex h-full items-center gap-1 transition-colors hover:text-[#0862db] " +
              (active ? "text-[#0862db] after:absolute after:inset-x-0 after:bottom-3 after:h-[3px] after:rounded-full after:bg-current" : "");
            if (!dropdown) return (
              <li key={href}>
                <Link className={style} href={href === "/" ? home : href} aria-current={active ? (href.includes("#") ? "location" : "page") : undefined}>{label}</Link>
              </li>
            );
            return (
              <li key={href} className="relative"
                onPointerEnter={e => { if (e.pointerType === "mouse") setExpanded(true); }}
                onPointerLeave={e => { if (e.pointerType === "mouse" && !e.currentTarget.contains(document.activeElement)) setExpanded(false); }}
                onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false); }}
                onKeyDown={e => { if (e.key === "Escape") { setExpanded(false); trigger.current?.focus(); } }}>
                <div className="flex h-full items-center">
                  <Link href={href} className={style} aria-current={active ? "location" : undefined} onClick={() => setExpanded(false)}>{label}</Link>
                  <button ref={trigger} type="button" aria-label="Destination menu" aria-expanded={expanded}
                    className="grid h-11 w-6 place-items-center hover:text-[#0862db]"
                    onClick={() => setExpanded(prev => !prev)}>
                    <ChevronDown size={15} className={expanded ? "rotate-180" : ""} />
                  </button>
                </div>
                <div onClick={() => setExpanded(false)}>
                  <DestinationsDropdown countries={countries} isOpen={expanded} />
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex shrink-0 items-center gap-1 xl:gap-3">
          <a href={"tel:" + company.contact.telMobile} aria-label="Call TIE Nepal" title={company.contact.mobile}
            className="grid size-10 place-items-center rounded-full bg-[#edf5ff] text-[#0d5dcb] hover:bg-blue-100 lg:hidden xl:grid">
            <Phone size={18} />
          </a>
          <Link href="/book" className="hidden items-center gap-2 rounded-full bg-[#0962db] px-5 py-3.5 text-[13px] font-bold text-white transition-colors hover:bg-[#0648ad] lg:flex xl:text-sm">
            Book consultation <ArrowUpRight size={17} />
          </Link>
          <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => panel.current?.showModal()}
            className="grid size-10 place-items-center lg:hidden"><Menu size={25} /></button>
        </div>
      </nav>
      <dialog ref={panel} data-lenis-prevent aria-label="Navigation" className="m-0 max-h-[90dvh] w-full max-w-none overscroll-contain rounded-b-3xl bg-white p-5 text-[#0b2953] backdrop:bg-[#041f44]/50"
        onClick={e => { if (e.target === e.currentTarget || (e.target as Element).closest("a")) panel.current?.close(); }}>
        <div className="mx-auto max-w-xl">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-xl font-bold">TIE Nepal</span>
            <button type="button" aria-label="Close menu" className="grid size-11 place-items-center rounded-full bg-blue-50" onClick={() => panel.current?.close()}><X /></button>
          </div>
          {links.map(({ label, href }) => (
            <Link key={href} className="flex items-center justify-between border-b border-blue-100 py-3.5 font-bold aria-[current]:text-blue-700" href={href === "/" ? home : href} aria-current={current === href ? "location" : undefined}>{label} <ArrowUpRight size={16} /></Link>
          ))}
          <div className="my-4 grid grid-cols-2 gap-x-2">
            {countries.map(c => (
              <Link key={c.slug} href={"/country/" + c.slug} className="flex min-h-11 items-center gap-2 text-[13px] font-semibold">
                <CountryFlag {...c} className="!h-4 !w-6" />{c.name}
              </Link>
            ))}
          </div>
          <Link href="/book" className="btn-primary w-full">Book consultation <ArrowUpRight size={17} /></Link>
        </div>
      </dialog>
    </header>
  );
}
