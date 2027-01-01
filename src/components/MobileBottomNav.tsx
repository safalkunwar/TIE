"use client";

import Link from "next/link";
import { useNavigation } from "@/hooks/useNavigation";
import { CalendarDays, Compass, GraduationCap, House, LayoutGrid } from "lucide-react";

const tabs = [
  { label: "Home", href: "/", icon: House },
  { label: "Explore", href: "/#destinations", icon: Compass },
  { label: "Test Prep", href: "/test-prep", icon: GraduationCap },
  { label: "Services", href: "/services", icon: LayoutGrid },
  { label: "Book", href: "/book", icon: CalendarDays },
];

export default function MobileBottomNav() {
  const { path, current } = useNavigation();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_24px_#0b295309] backdrop-blur-lg lg:hidden" aria-label="Mobile navigation">
      <ul className="mx-auto grid max-w-2xl grid-cols-5">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = current === href || (href === "/" && ["/#stories", "/#about"].includes(current));
          return (
            <li key={href}>
              <Link href={href === "/" && path === "/" ? "/#top" : href} aria-current={active ? "page" : undefined}
                className={"relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-bold " +
                  (active ? "text-[#0962db] before:absolute before:top-0 before:h-[3px] before:w-9 before:rounded-full before:bg-current" : "text-[#53647b]")}>
                <Icon size={21} strokeWidth={active ? 2.35 : 1.8} />{label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
