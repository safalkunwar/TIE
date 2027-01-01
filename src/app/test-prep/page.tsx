import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, GraduationCap, MessageCircleCheck, ClipboardCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import ProgramDirectory from "@/components/TestPrepCard";
import Testimonials from "@/components/Testimonials";
import MobileBottomNav from "@/components/MobileBottomNav";
import prisma from "@/lib/db";
import { pageMetadata } from "@/lib/seo";
import styles from "./prep.module.css";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "/test-prep", "Test Preparation",
  "Compare IELTS, PTE, TOEFL, SAT, GRE, GMAT and Japanese language classes at TIE Nepal in Pokhara.",
);

const credentials = [
  ["govt-approval.jpg", "Government approved"],
  ["icef-accredited.png", "ICEF accredited"],
  ["ecan-logo.jpg", "ECAN member"],
  ["british-council-logo.png", "British Council agent"],
];

export default async function TestPrepPage() {
  const [countries, stories] = await Promise.all([
    prisma.country.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, select: { name: true, slug: true, flag: true } }),
    prisma.testimonial.findMany({
      where: { published: true, visaGranted: true, country: { published: true } },
      include: { country: { select: { name: true, slug: true, flag: true } } },
      orderBy: { sortOrder: "asc" },
    }),
  ]);
  const testimonials = stories.map(t => ({
    name: t.studentName, destination: t.country?.name ?? "", slug: t.country?.slug ?? "",
    flag: t.country?.flag ?? "", quote: t.quote, image: t.avatar || "",
    visaGranted: t.visaGranted, sourceUrl: t.sourceUrl,
  }));

  return (
    <div className={styles.page}>
      <Navbar countries={countries} />
      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero}>
          <div className={"container-x " + styles.scene}>
            <div className={styles.copy}>
              <p className={styles.eyebrow}><GraduationCap size={22} /> Test preparation</p>
              <h1>Reach your<br /><span>target <span className="score-swoosh">score.</span></span></h1>
              <p className={styles.lead}>Get ready for exam day with small classes, weekly mock tests and personal feedback in Pokhara.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#programs">Explore programs <ArrowDown size={17} /></a>
                <Link className={styles.secondary} href="/book?topic=tests">Talk to a counsellor <ArrowUpRight size={17} /></Link>
              </div>
            </div>
            <div className={styles.visual} aria-hidden>
              <svg className={styles.route} viewBox="0 0 200 150" fill="none">
                <path d="M3 147C104 138 126 64 86 72C49 79 88 151 159 40" stroke="#1971d4" strokeWidth="2" strokeDasharray="6 7" strokeLinecap="round" />
                <path d="M127 27 193 5 167 67 155 39Z" fill="white" stroke="#105bbc" strokeWidth="3.2" strokeLinejoin="round" />
                <path d="M193 5 155 39 150 57 161 51Z" fill="#a5d6ff" stroke="#105bbc" strokeWidth="3.2" strokeLinejoin="round" />
              </svg>
              <Image src="/prep/student.webp" width={864} height={1080} className={styles.student} priority unoptimized alt="" />
              <svg className={styles.stars} viewBox="0 0 86 78" fill="#ffae05">
                <path d="M49 0Q52 27 74 27Q52 29 49 54Q47 30 23 27Q47 26 49 0M14 41Q16 57 28 57Q16 59 14 74Q13 59 0 57Q13 57 14 41" />
              </svg>
              <span className={styles.mock}><ClipboardCheck size={21} />Weekly mocks</span>
              <span className={styles.feedback}><MessageCircleCheck size={21} />1:1 feedback</span>
            </div>
          </div>
        </section>
        <ProgramDirectory />
        <section aria-label="Accreditations" className="container-x">
          <div className={styles.credentials}>
            {credentials.map(([file, title]) => (
              <div key={file}><Image src={"/gallery/" + file} width={66} height={50} alt="" />{title}</div>
            ))}
          </div>
        </section>
        {testimonials.length > 0 && <Testimonials testimonials={testimonials} />}
        <CTA topic="tests" />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
