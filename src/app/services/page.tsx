import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Plane } from "lucide-react";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import Navbar from "@/components/Navbar";
import ServiceCard from "@/components/ServiceCard";
import { servicesData } from "@/data/company";
import prisma from "@/lib/db";
import styles from "./services.module.css";

export const metadata = pageMetadata(
  "/services", "Study Abroad Services",
  "Explore study abroad counselling, test preparation, university applications, visa support and pre-departure planning with TIE Nepal in Pokhara.",
);

export default async function ServicesPage() {
  const destinations = await prisma.country.findMany({
    where: { published: true }, orderBy: { sortOrder: "asc" },
    select: { slug: true, name: true, flag: true },
  });
  return (
    <div className={styles.page}>
      <Navbar countries={destinations} />
      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero}>
          <div className={`container-x ${styles.heroGrid}`}>
            <div>
              <p className={styles.eyebrow}>Our services</p>
              <h1>
                Study abroad <br />
                <span>with a plan.</span>
              </h1>
              <p className={styles.intro}>
                Our counsellors in Pokhara help you compare courses, prepare your
                application and plan your first days abroad.
              </p>
              <div className={styles.actions}>
                <Link href="/book" className={styles.primary}>
                  Book a free consultation <ArrowRight size={17} aria-hidden />
                </Link>
                <a href="#services" className={styles.link}>
                  Explore services <ArrowDown size={16} aria-hidden />
                </a>
              </div>
            </div>
            <div className={styles.photo}>
              <Image
                src="/gallery/journey-graduation.jpg"
                alt="Students celebrating graduation"
                fill
                priority
                sizes="(min-width: 1280px) 515px, (min-width: 880px) 43vw, 90vw"
              />
              <svg className={styles.trail} viewBox="0 0 150 90" aria-hidden="true">
                <path d="M2 82C85 84 90 21 60 34S62 91 134 12" />
              </svg>
              <span className={styles.plane} aria-hidden="true">
                <Plane size={27} />
              </span>
            </div>
          </div>
        </section>

        <section id="services" className={`container-x ${styles.directory}`} aria-labelledby="services-title">
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Student support</p>
            <h2 id="services-title">Where do you need help?</h2>
            <p>Choose a service to see what we cover and what to bring to your consultation.</p>
            <Link href="/book?topic=scholarships" className={styles.link}>
              Ask about scholarships <ArrowUpRight size={17} aria-hidden />
            </Link>
          </div>
          <div>
            {servicesData.map((service) => (
              <ServiceCard key={service.icon} service={service} />
            ))}
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
