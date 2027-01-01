"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import type { MapDestination as Destination } from "@/data/destinations";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import CountryFlag from "@/components/ui/CountryFlag";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const GlobeScene = dynamic(() => import("@/three/GlobeScene"), {
  ssr: false,
  loading: () => <MapPreview loading />,
});

class GlobeBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Globe({ countries, stories = [] }: { countries: Destination[]; stories?: {slug: string; name: string; image: string}[] }) {
  const displayCountries = countries;
  const [selected, setSelected] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [flat, setFlat] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [rotating, setRotating] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const wrapper = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = wrapper.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) {
        setLoaded(true);
        if (!window.WebGL2RenderingContext) setFlat(true);
      }
    }, { threshold: 0.05, rootMargin: "100px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const active = displayCountries.find((country) => country.slug === selected) ?? displayCountries[0];
  const visas = stories.filter(story => story.slug === active?.slug);
  const mapCountries = useMemo(() => displayCountries.filter((country) =>
    Number.isFinite(country.lat) && Number.isFinite(country.lng) &&
    Math.abs(country.lat) <= 90 && Math.abs(country.lng) <= 180 &&
    !(country.lat === 0 && country.lng === 0),
  ), [displayCountries]);

  const selectCountry = (country: Destination) => {
    setSelected(country.slug);
    setRotating(false);
  };

  return (
    <section id="globe" className="section relative">
      <div className="container-x">
        <SectionHeading
          eyebrow={`One world. ${displayCountries.length} destinations.`}
          title={<>Spin the globe.<br /><span className="text-gradient-ocean">Find your future.</span></>}
          description="Choose a flag or a country below to explore study options from Pokhara."
        />

        <div className="globe-explorer mt-12">
          <div ref={wrapper} className="globe-stage">
            <div className="pointer-events-none absolute left-5 top-5 z-40 flex items-center gap-2.5 rounded-full border border-white/90 bg-white/90 py-2 pl-2 pr-4 shadow-sm sm:left-7 sm:top-7">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-sky-50"><Image src="/gallery/tie-logo.png" alt="TIE" width={30} height={30} /></span>
              <div><p className="text-[9px] font-bold uppercase tracking-[0.16em] text-mist-dim">Your starting point</p><p className="text-xs font-bold text-ocean-deep">Pokhara, Nepal</p></div>
            </div>
            <span aria-hidden className="pointer-events-none absolute right-7 top-8 z-40 flex flex-col items-center gap-1 text-[10px] font-bold text-ocean-deep/60"><span>N</span><Icon name="compass" className="h-6 w-6" /></span>
            <div className="globe-shadow" aria-hidden />
            <div className="globe-canvas" role="group" aria-label="Interactive world map. Drag to rotate, or use the destination buttons below.">
              {flat ? <MapPreview countries={mapCountries} selected={selected} onSelect={selectCountry}/> : loaded ? (
                <GlobeBoundary onFailure={() => setFlat(true)}>
                  <GlobeScene
                    countries={mapCountries}
                    selected={selected}
                    onSelect={selectCountry}
                    running={inView && pageVisible}
                    autoRotate={rotating}
                    reducedMotion={reduced}
                    resetKey={resetKey}
                  />
                </GlobeBoundary>
              ) : <MapPreview loading />}
            </div>
            {!flat && <div className="absolute inset-x-4 bottom-5 z-40 flex flex-wrap items-center justify-center gap-2">
              <button type="button" className="map-control" onClick={() => { setSelected(null); setResetKey((key) => key + 1); }} aria-label="Reset globe to Nepal">
                <Icon name="home" className="h-3.5 w-3.5" /> Recenter
              </button>
              {!reduced && <button type="button" className="map-control" aria-pressed={rotating} onClick={() => {
                if (!rotating) setSelected(null);
                setRotating(!rotating);
              }}><span aria-hidden>{rotating ? "Ⅱ" : "▷"}</span>{rotating ? "Pause spin" : "Auto spin"}</button>}
              <span className="hidden text-[10px] text-mist-muted sm:ml-2 sm:inline">Drag to explore · Tap a pin</span>
            </div>}
          </div>

          {active ? <div className="globe-details" id="globe-details">
            <div aria-live="polite" aria-atomic="true">
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ocean"><span className="h-1.5 w-1.5 rounded-full bg-azure" />{selected ? "Your next chapter" : "Destination spotlight"}</span>
                <Icon name="plane" className="h-5 w-5 text-ocean/50" />
              </div>
              <h3 className="flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-ocean-deep sm:text-4xl"><CountryFlag slug={active.slug} name={active.name} flag={active.flag} />{active.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist-muted">{active.tagline}</p>
              {visas.length > 0 && <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                {visas.map(story => <Link key={story.name} href="#stories" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 py-1 pl-1 pr-3 hover:bg-emerald-100">
                  {story.image.startsWith("/students/") && !/-(poster|source)\.(jpe?g|png|webp)$/i.test(story.image) && <Image className="h-9 w-9 rounded-full object-cover" width={36} height={36} src={story.image} alt="" />}
                  <span className="text-xs font-bold text-slate-800">{story.name}<span className="block text-[11px] text-emerald-800">Visa granted</span></span>
                </Link>)}
              </div>}
              <div className="my-5 grid gap-3 sm:grid-cols-2">
                <InfoCell label="Main intakes" value={active.intake} icon="compass" />
                <InfoCell label="Study language" value={active.language.split("(")[0].replace(" programs", "").trim()} icon="cap" />
              </div>
              {active.topUniversities.length > 0 && <div className="rounded-2xl bg-sky-50 p-4">
                <p className="mb-2 text-xs font-bold text-ocean-deep">Universities to explore</p>
                <ul className="space-y-1 text-sm text-mist-muted">
                  {active.topUniversities.slice(0, 3).map(university => <li key={university}>{university}</li>)}
                </ul>
              </div>}
              <p className="mt-4 text-xs leading-relaxed text-mist-muted">Intakes vary by course. Check the country guide for funding options, visa resources and application steps.</p>
            </div>
            <Link href={`/country/${active.slug}`} className="btn-primary mt-6 w-full">Explore {active.name}<Icon name="arrow" className="h-4 w-4" /></Link>
            <Link href={"/book?country=" + active.slug} className="mt-3 block text-center text-xs font-semibold text-ocean hover:underline">Let’s plan your journey together</Link>
          </div> : <div className="globe-details flex flex-col justify-center">
            <h3 className="font-display text-2xl font-bold text-ocean-deep">Your journey starts with a conversation.</h3>
            <p className="mt-3 text-sm text-mist-muted">Our team can help you explore your study options.</p>
            <Link href="/book" className="btn-primary mt-6">Book a free consultation</Link>
          </div>}
        </div>
        {displayCountries.length > 0 && <div className="mt-6 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Choose a study destination">
          {displayCountries.map((country) => (
            <button
              type="button"
              key={country.slug}
              aria-controls="globe-details"
              onClick={() => {
                selectCountry(country);
                if (window.innerWidth < 1024) document.getElementById("globe-details")?.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" });
              }}
              aria-pressed={active?.slug === country.slug}
              className={`destination-chip ${active?.slug === country.slug ? "is-active" : ""}`}
            ><CountryFlag slug={country.slug} name={country.name} flag={country.flag} className="!h-4 !w-5" />{country.name}<Icon name="arrow" className="h-3 w-3" /></button>
          ))}
        </div>}
      </div>
    </section>
  );
}

function InfoCell({ label, value, icon }: { label: string; value: string; icon: "cap" | "compass" }) {
  return <div className="rounded-2xl border border-ocean/10 bg-white p-3.5"><div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-mist-dim"><Icon name={icon} className="h-3.5 w-3.5" />{label}</div><p className="text-sm font-bold text-ocean-deep">{value || "Ask your counsellor"}</p></div>;
}

function MapPreview({ loading = false, countries = [], selected, onSelect }: {
  loading?: boolean;
  countries?: Destination[];
  selected?: string | null;
  onSelect?: (place: Destination) => void;
}) {
  // Keep neighbouring countries individually tappable at small widths.
  const offset: Record<string, [number, number]> = {
    ireland: [-28, 8], uk: [-3, -20], denmark: [20, 8],
    canada: [-12, -13], usa: [-8, 9], japan: [4, -11], "new-zealand": [-5, 6],
  };
  return <div className="flex h-full flex-col items-center justify-center gap-5 px-5">
    <div className="relative w-full rounded-3xl border border-white bg-sky-100 shadow-blue-soft [&>img]:rounded-3xl">
      <Image src="/maps/world.svg" alt="World map showing the continents" width={1440} height={720} />
      <div className="absolute left-[73.3%] top-[34.3%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-orange-300 bg-white p-1 shadow-md"><Image src="/gallery/tie-logo.png" alt="TIE Nepal" width={28} height={28} /></div>
      {countries.map(place => {
        const [dx,dy] = offset[place.slug] || [0,0];
        return <button key={place.slug} type="button" aria-label={`Explore ${place.name}`}
          aria-pressed={place.slug === selected} onClick={() => onSelect?.(place)}
          className="absolute grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-white shadow-md aria-pressed:border-blue-600 aria-pressed:bg-blue-100"
          style={{left: `${50+place.lng/3.6}%`,top: `${50-place.lat/1.8}%`,transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`}}>
          <CountryFlag {...place} className="!w-5 !h-4"/>
        </button>;
      })}
    </div>
    <p className="text-center text-sm font-semibold text-ocean-deep" role="status">{loading ? "Getting your world ready…" : countries.find(c => c.slug === selected)?.name || "Tap a flag to explore a destination"}</p>
  </div>;
}
