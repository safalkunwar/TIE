"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CountryFlag from "./ui/CountryFlag";

type Place = { name: string; slug: string; flag: string };

export default function DestinationsDropdown({ countries, isOpen }: {
  countries: Place[];
  isOpen: boolean;
}) {
  if (!isOpen || !countries.length) return null;
  return (
    <div className="absolute -left-16 top-full z-50 w-[450px] pt-1">
      <div data-lenis-prevent className="grid max-h-[70vh] grid-cols-2 gap-1 overflow-y-auto rounded-3xl border border-blue-100 bg-white p-3 shadow-xl">
        {countries.map(country => (
          <Link key={country.slug} href={"/country/" + country.slug}
            className="flex items-center gap-2 rounded-xl px-3 py-3.5 text-sm font-semibold text-ocean-deep hover:bg-sky-50 focus:bg-sky-50">
            <CountryFlag {...country} className="!h-4 !w-6" />
            {country.name}
          </Link>
        ))}
        <Link href="/#globe" className="col-span-2 mt-1 flex items-center justify-between rounded-xl bg-sky-50 px-3 py-3 text-sm font-semibold text-ocean hover:bg-sky-100">
          Explore the globe <ArrowUpRight size={17} />
        </Link>
      </div>
    </div>
  );
}
