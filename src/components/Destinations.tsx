import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MapDestination } from "@/data/destinations";
import SectionHeading from "@/components/ui/SectionHeading";
import CountryFlag from "@/components/ui/CountryFlag";
import { getDestinationImage } from "@/lib/destinationImage";

export default function Destinations({ countries }: { countries: (MapDestination & { image: string })[] }) {
  return (
    <section id="destinations" className="section bg-sky-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Study destinations"
          title={<>Where will you <span className="text-gradient-ocean">study?</span></>}
          description="Compare typical intakes and explore courses, funding and application steps in each guide."
        />
        <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {countries.map(place => (
            <Link key={place.slug} href={"/country/" + place.slug}
              className="group flex min-w-0 items-center overflow-hidden rounded-2xl border border-blue-100 bg-white text-ocean-deep shadow-sm transition-shadow hover:shadow-lg sm:block sm:rounded-3xl"
              aria-label={"Study in " + place.name}>
              <div className="relative h-24 w-[29%] shrink-0 overflow-hidden bg-blue-100 sm:aspect-[1.6] sm:h-auto sm:w-full">
                <Image src={getDestinationImage(place.slug, place.image)} alt="" fill
                  sizes="(max-width: 639px) 26vw, (max-width: 1023px) 45vw, 280px"
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                <span className="absolute bottom-2 left-2 grid size-8 place-items-center rounded-xl bg-white shadow-sm sm:bottom-4 sm:left-4 sm:size-10">
                  <CountryFlag {...place} className="!h-4 !w-5 sm:!h-5 sm:!w-6" />
                </span>
              </div>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-1.5 p-3 sm:p-5">
                <div className="min-w-0">
                  <h3 className="break-words font-display text-base font-bold tracking-tight sm:text-lg">{place.name}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-600">{place.intake ? "Intakes · " + place.intake : "View study guide"}</p>
                </div>
                <ArrowUpRight className="size-[18px] shrink-0 text-blue-700 transition-transform motion-safe:group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
        </div>
        {!countries.length && <Link href="/book" className="btn-primary mx-auto mt-8 flex w-fit">Discuss study options</Link>}
      </div>
    </section>
  );
}
