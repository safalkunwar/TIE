"use client";

import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";
import Icon from "@/components/ui/Icon";
import Link from "next/link";
import { company } from "@/data/company";

export default function About() {
  const ref = useReveal<HTMLDivElement>();
  const imgRef = useReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="about" className="section relative">
      <div className="container-x">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Left — team photo with floating credential chips */}
          <div ref={imgRef} className="reveal relative">
            <div className="relative overflow-hidden rounded-5xl border border-ink-line bg-white shadow-card">
              <div className="relative aspect-[5/4] sm:aspect-[16/9] lg:aspect-[5/4]">
                <Image
                  src="/gallery/team.jpg"
                  alt="The Target International Education counsellors in Pokhara"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/40 via-transparent to-transparent" />
              </div>
            </div>

            {/* Floating credential chip — top right */}
            <div className="absolute -right-3 top-8 animate-float rounded-2xl border border-ink-line bg-white/90 px-4 py-3 shadow-card backdrop-blur sm:-right-6">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-ocean/10 text-ocean">
                  <Icon name="star" className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold text-ocean-deep">
                    ICEF Accredited
                  </div>
                  <div className="text-[11px] text-mist-muted">Trusted Agency</div>
                </div>
              </div>
            </div>

            {/* Floating chip — bottom left */}
            <div className="absolute -left-3 bottom-10 rounded-2xl border border-ink-line bg-white/90 px-4 py-3 shadow-card backdrop-blur sm:-left-6">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-ocean/10 text-ocean">
                  <Icon name="cap" className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold text-ocean-deep">
                    Est. {company.foundedYear}
                  </div>
                  <div className="text-[11px] text-mist-muted">Pokhara, Nepal</div>
                </div>
              </div>
            </div>
            </div>

            {/* Right — story copy */}
          <div ref={ref} className="reveal flex flex-col items-start gap-6">
            <span className="eyebrow">
              <span className="h-px w-6 bg-ocean/50" />
              Why TIE Nepal
            </span>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tightest text-ocean-deep sm:text-5xl">
              Meet your team{" "}
              <span className="text-gradient-ocean">in Pokhara.</span>
            </h2>
            <p className="max-w-xl leading-relaxed text-slate-600">
              Since {company.foundedYear}, Target International Education has helped students in Nepal plan their studies abroad. Visit us in Chipledhunga or speak to a counsellor by phone or video.
            </p>
            <p className="max-w-xl leading-relaxed text-slate-600">
              Bring your grades, a budget and any questions you have. We’ll compare courses, explain the documents you’ll need and help you decide what to do first.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link className="btn-primary" href="/book">Meet a counsellor <Icon name="arrow" className="h-4 w-4" /></Link>
              <a className="py-3 text-sm font-bold text-ocean hover:underline" href="#why">View our credentials</a>
            </div>
          </div>
        </div>
      </div>
      </section>
  );
}
