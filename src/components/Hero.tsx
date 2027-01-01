"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Globe2 } from "lucide-react";
import CountryFlag from "./ui/CountryFlag";
import { getDestinationImage } from "@/lib/destinationImage";
import FlightScene from "./FlightScene";
import "./flight.css";

type Place = { slug: string; name: string; flag: string; image: string };

export default function Hero({ countries }: { countries: Place[] }) {
  const rail = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const row = rail.current;
    if (!row || !row.firstElementChild) return;
    const step = row.firstElementChild.clientWidth + parseFloat(getComputedStyle(row).columnGap);
    const end = row.scrollWidth - row.clientWidth;
    const target = row.scrollLeft >= end - 2 && direction > 0 ? 0
      : row.scrollLeft < 2 && direction < 0 ? end : row.scrollLeft + direction * step;
    row.scrollTo({ left: target, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section id="top" className="flight">
      <div className="container-x relative">
        <div className="flight-intro">
          <FlightScene />
          <div className="flight-copy">
            <p className="flight-kicker"><CountryFlag slug="nepal" name="Nepal"/>Study abroad from Nepal</p>
            <h1>Your future,<br/><span>beyond <span className="score-swoosh">borders.</span></span></h1>
            <p className="flight-lead">From choosing a university to preparing your visa, get personal guidance from our team in Pokhara.</p>
            <div className="flight-actions">
              <Link href="/book">Book free consultation <ArrowRight size={18}/></Link>
              <a href="#globe"><Globe2 size={19}/> Explore the globe</a>
            </div>
          </div>
        </div>
        {countries.length > 0 && <div className="flight-places">
          <div className="place-heading">
            <h2>Explore destinations</h2>
            <div className="flex items-center gap-2">
              <a href="#destinations" className="all-places">View all <ArrowUpRight size={16}/></a>
              {countries.length > 1 && <>
                <button type="button" aria-label="Previous destinations" onClick={() => move(-1)}><ChevronLeft size={18}/></button>
                <button type="button" aria-label="Next destinations" onClick={() => move(1)}><ChevronRight size={18}/></button>
              </>}
            </div>
          </div>
          <div ref={rail} className="place-rail" aria-label="Country guides">
            {countries.map((place,i) => (
              <Link key={place.slug} href={"/country/"+place.slug} className="place-tile">
                <Image fill priority={i<2} sizes="(max-width: 640px) 43vw, (max-width: 990px) 30vw, 245px" src={getDestinationImage(place.slug,place.image)} alt="" />
                <span className="tile-title"><CountryFlag {...place}/>{place.name}</span>
                <ArrowUpRight className="tile-arrow" size={19}/>
              </Link>
            ))}
          </div>
        </div>}
      </div>
    </section>
  );
}
