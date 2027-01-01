"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowUpRight, Check, Compass, GraduationCap, LifeBuoy,
  PlaneTakeoff, Plus, ShieldCheck, University,
} from "lucide-react";
import type { ServicesData } from "@/data/company";
import styles from "@/app/services/services.module.css";

const serviceGuide = {
  compass: {
    id: "career-counselling",
    Icon: Compass,
    summary: "Find courses that fit your interests, grades and budget.",
    step: "Bring your latest grades, a rough budget and a few subjects you enjoy. It’s fine if you haven’t chosen a country yet.",
    href: "/book?topic=courses",
    action: "Discuss my options",
  },
  cap: {
    id: "test-preparation",
    Icon: GraduationCap,
    summary: "Choose an exam and plan your practice around a target score.",
    step: "Share the test requirements for your preferred course and any recent practice scores. We’ll use them to plan your preparation.",
    href: "/book?topic=tests",
    action: "Plan my test preparation",
  },
  doc: {
    id: "university-applications",
    Icon: University,
    summary: "Build a shortlist and get your documents ready for each deadline.",
    step: "Bring your transcripts, preferred intake and any courses you’ve saved. If you have a draft statement, bring that too.",
    href: "/book?topic=applications",
    action: "Review my application",
  },
  shield: {
    id: "visa-processing",
    Icon: ShieldCheck,
    summary: "Organise financial evidence and practise interview questions.",
    step: "Bring your offer letter and a list of the documents you have. We’ll identify gaps and help you plan what to gather next.",
    href: "/book?topic=applications",
    action: "Discuss my visa documents",
  },
  plane: {
    id: "pre-departure",
    Icon: PlaneTakeoff,
    summary: "Work out where to stay, what to pack and how to reach campus.",
    step: "Share your course start date, arrival city and any travel plans you’ve made so far. We’ll map out your first week.",
    href: "/book?topic=departure",
    action: "Plan my departure",
  },
  star: {
    id: "ongoing-support",
    Icon: LifeBuoy,
    summary: "Stay connected during your studies, through to graduation.",
    step: "Tell us where you’re studying, what you need help with and whether there’s a deadline. Include your time zone when arranging a call.",
    href: "/book",
    action: "Arrange a check-in",
  },
};

export default function ServiceCard({ service }: { service: ServicesData }) {
  const { id, Icon, summary, step, href, action } = serviceGuide[service.icon];
  const details = useRef<HTMLDetailsElement>(null);
  const bullets = service.icon === "doc"
    ? ["Course and university comparison", ...service.bullets.slice(1)]
    : service.bullets;

  useEffect(() => {
    const openLinkedService = () => {
      if (details.current && window.location.hash === `#${id}`) {
        details.current.open = true;
      }
    };
    const followAnchor = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (anchor.origin === location.origin && anchor.pathname === location.pathname && anchor.hash === "#" + id && details.current) {
        details.current.open = true;
      }
    };
    openLinkedService();
    window.addEventListener("hashchange", openLinkedService);
    document.addEventListener("click", followAnchor);
    return () => {
      window.removeEventListener("hashchange", openLinkedService);
      document.removeEventListener("click", followAnchor);
    };
  }, [id]);

  return (
    <details id={id} className={styles.card} ref={details}>
      <summary>
        <span className={styles.icon}><Icon size={24} strokeWidth={1.9} aria-hidden /></span>
        <span>
          <strong>{service.title}</strong>
          <span className={styles.summary}>{summary}</span>
        </span>
        <Plus className={styles.toggle} size={22} aria-hidden />
      </summary>
      <div className={styles.detail}>
        <ul>
          {bullets.map((item) => (
            <li key={item}><Check size={16} aria-hidden />{item}</li>
          ))}
        </ul>
        <p>{step}</p>
        <div className={styles.actions}>
          <Link href={href} className={styles.link}>
            {action} <ArrowUpRight size={17} aria-hidden />
          </Link>
          {service.icon === "cap" && (
            <Link href="/test-prep" className={styles.link}>
              Compare exams <ArrowUpRight size={17} aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </details>
  );
}
