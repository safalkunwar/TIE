"use client";

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import CredentialCard from "@/components/CredentialCard";

const credentials = [
  {
    title: "ECAN Member",
    desc: "Member of the Educational Consultancy Association of Nepal.",
    icon: "shield" as const,
  },
  {
    title: "ICEF Certified",
    desc: "Recognised internationally as a trusted educational agency.",
    icon: "star" as const,
  },
  {
    title: "British Council Agent",
    desc: "Authorised counsellors for UK university and English-test pathways.",
    icon: "cap" as const,
  },
  {
    title: "Govt. of Nepal Approved",
    desc: "Licensed educational consultancy under the Ministry of Education.",
    icon: "check" as const,
  },
];

export default function SocialProof() {
  return (
    <section id="why" className="section relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why students trust TIE"
          title={
            <>
              Our credentials{" "}
              <span className="text-gradient-ocean">and affiliations.</span>
            </>
          }
          description="Our team has guided students from Pokhara since 2012."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c, i) => (
            <CredentialCard key={c.title} credential={c} index={i} />
          ))}
        </div>

        {/* Partner ribbon */}
        <div className="mt-14 rounded-4xl border border-ink-line bg-white/60 py-8 shadow-blue-soft backdrop-blur">
          <p className="mb-6 text-center text-xs uppercase tracking-[0.25em] text-mist-muted">
            Official partners & affiliations
          </p>
          <div className="overflow-x-auto py-2">
            <div className="flex w-full justify-center px-4">
              <Image
                src="/gallery/membership.jpg"
                alt="ECAN, ICEF, British Council, IDP, PTE, Duolingo, OET, Government of Nepal"
                width={1600}
                height={200}
                className="h-auto max-h-20 w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
