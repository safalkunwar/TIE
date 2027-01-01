import type { Metadata } from "next";
import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import Navbar from "@/components/Navbar";
import CountryGuide, { type GuideSection } from "@/components/CountryGuide";
import CountryFlag from "@/components/ui/CountryFlag";
import Icon from "@/components/ui/Icon";
import Testimonials from "@/components/Testimonials";
import { destinations } from "@/data/destinations";
import { getDestinationDetail, getDestinationTagline } from "@/data/destinationDetail";
import { getDestinationImage } from "@/lib/destinationImage";
import { pageMetadata } from "@/lib/seo";
import styles from "./country.module.css";

function placeName(name: string) {
  return name === "United States" || name === "United Kingdom" ? "the " + name : name;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const country = await prisma.country.findUnique({
    where: { slug: (await params).slug },
    select: { name: true, slug: true, published: true },
  });
  if (!country?.published) return { title: "Destination not found", robots: { index: false } };
  const name = placeName(country.name);
  return pageMetadata(
    "/country/" + country.slug,
    `Study in ${name}`,
    `Explore courses, student life and application guidance for studying in ${name} with Target International Education in Pokhara.`,
  );
}

// The first release seeded these answers into SQLite. Match the original answer
// text so edited and newly published FAQs are never overwritten by sample copy.
const oldAnswers: Record<string, string[]> = {
  australia: [
    "Yes. Student visa holders can work 48 hours per fortnight during semester and unlimited hours in breaks.",
    "The Temporary Graduate visa (485) allows 2–4 years of post-study work depending on qualification and location.",
  ],
  canada: [
    "Canada is among the most immigration-friendly destinations — PGWP work experience boosts Express Entry and PNP profiles significantly.",
    "Study Permit holders may be able to bring a spouse (with open work Permit) and children (with study access) depending on program length and funds.",
  ],
  uk: [
    "Most taugght Master's are one year full-time, making the UK the fastest route to a postgraduate qualification in English.",
    "Yes — the Graduate Route allows 2 years of work (3 for PhD) without sponsorship.",
  ],
  usa: [
    "Sticker prices are high, but scholarships, assistantships and need-based aid can significantly lower the net cost — especially at graduate level.",
    "Yes via on-campus work and, after study, OPT (12 months, 36 for STEM) and eventually H-1B sponsorship.",
  ],
  japan: [
    "Not always — many universities now offer English-taugght degrees. However, daily life and part-time work are much easier with Japanese ability.",
    "Yes — low tuition at national universities plus MEXT/JASSO scholarships and fee waivers make Japan one of the most affordable developed destinations.",
  ],
  "new-zealand": [
    "The Post-Study Work Visa offers 1–3 years depending on your qualification level and where you studied.",
    "Yes — it consistently ranks among the safest countries, with a welcoming, low-crime environment and strong student welfare systems.",
  ],
  denmark: [
    "EU/EEA students study free at Bachelor's and often master's level. Non-EU students pay tuition but can apply for government and university scholarships.",
    "Yes — the Establishment Card lets graduates seek Danish jobs, leading to work Permits and eventual permanent residence.",
  ],
};

export default async function CountryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const country = await prisma.country.findUnique({
    where: { slug: (await params).slug },
    include: {
      hero: true,
      universities: { where: { published: true }, orderBy: { sortOrder: "asc" } },
      countryScholarships: { where: { published: true }, orderBy: { sortOrder: "asc" } },
      faqs: { where: { published: true }, orderBy: { sortOrder: "asc" } },
      testimonials: { where: { published: true, visaGranted: true }, orderBy: { sortOrder: "asc" } },
    },
  });
  if (!country?.published) notFound();
  const allCountries = await prisma.country.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
    select: { slug: true, name: true, flag: true },
  });
  const detail = getDestinationDetail(country.slug);
  const seed = destinations.find(item => item.slug === country.slug);
  const heroImage = getDestinationImage(country.slug, country.hero?.image || country.image);
  const heroTitle = country.hero?.title;
  const customTitle = heroTitle && heroTitle !== `Study in ${country.name}` && heroTitle !== `Study in ${seed?.name}`;
  const heroSubtitle = country.hero?.subtitle;
  const intro = heroSubtitle && heroSubtitle !== seed?.tagline
    ? heroSubtitle
    : getDestinationTagline(country.slug, country.tagline);
  const name = placeName(country.name);
  const booking = "/book?country=" + encodeURIComponent(country.slug);
  const alternatives = allCountries.filter(item => item.slug !== country.slug);

  const faqItems = country.faqs.map(faq => {
    const index = detail ? oldAnswers[country.slug]?.indexOf(faq.answer) : undefined;
    const fresh = index !== undefined && index >= 0 ? detail?.faqs[index] : undefined;
    return fresh ? { id: faq.id, ...fresh } : faq;
  });

  const custom = (field: "tuition" | "language" | "workWhileStudying" | "postStudyWork" | "visaPathway" | "scholarships") =>
    country[field] && country[field] !== seed?.[field] ? country[field] : undefined;
  const tuition = custom("tuition");
  const language = custom("language") || detail?.language;
  const scholarships = custom("scholarships") || detail?.scholarships;
  const universityCount = country.universities.length;
  const facts: { label: string; value?: string; icon: "compass" | "doc" | "cap" | "globe"; href?: string }[] = [
    { label: "Main intakes", value: country.intake, icon: "compass" },
    { label: "Language", value: language, icon: "doc" },
    tuition
      ? { label: "Tuition guide", value: tuition, icon: "cap" }
      : { label: "Local currency", value: detail?.currency, icon: "globe" },
    { label: "Universities", value: universityCount ? `View ${universityCount} ${universityCount === 1 ? "university" : "universities"}` : "", icon: "cap", href: "#universities" },
  ];
  const sections: GuideSection[] = [
    { id: "overview", label: "Overview", intro: `Get to know ${country.name}.`, blocks: [
      { title: "Choosing a campus", text: detail?.overview || intro },
      { title: "What to compare", text: detail?.whyStudy },
      { title: "The education system", text: detail?.educationSystem },
      { title: "Fields to explore", items: detail?.popularCourses },
    ] },
    { id: "costs", label: "Costs & funding", intro: "Build a budget around your study plans.", blocks: [
      { title: "Tuition fees", text: [tuition, detail?.tuitionFees].filter(Boolean).join(" · ") },
      { title: "Everyday living costs", text: detail?.livingCosts },
      { title: "Scholarship opportunities", text: scholarships },
      ...country.countryScholarships
        .filter(item => item.amount || item.deadline || (item.description !== seed?.scholarships && item.description !== scholarships))
        .map(item => ({ title: item.name, text: [item.amount, item.description, item.deadline && `Apply by ${item.deadline}`].filter(Boolean).join(" · ") })),
    ] },
    { id: "applications", label: "Applying", intro: "Check the requirements for your course and intake.", blocks: [
      { title: "Entry requirements", items: detail?.admissionRequirements },
      { title: "Language requirements", text: custom("language") || detail?.englishRequirements || language },
      { title: "What to prepare", items: detail?.requiredDocuments },
      { title: "Typical start dates", text: country.intake },
      { title: "Your application, step by step", steps: detail?.applicationTimeline },
    ] },
    { id: "life", label: "Student life", intro: "Plan for life beyond your lectures.", blocks: [
      { title: "Life on and off campus", text: detail?.studentLife },
      { title: "Finding your new home", text: detail?.accommodation },
      { title: "Weather & seasons", text: detail?.climate },
    ] },
    { id: "visa", label: "Visas & work", intro: "Rules can change. Check the official guidance for your course, nationality and application date.", blocks: [
      { title: "Preparing your application", text: custom("visaPathway") || detail?.visaProcess },
      { title: "Working while studying", text: custom("workWhileStudying") || detail?.workWhileStudying },
      { title: "After graduation", text: custom("postStudyWork") || detail?.prOpportunities },
    ] },
  ];
  const visibleSections = sections.filter(section =>
    section.blocks.some(block => block.text || block.items?.length || block.steps?.length));
  const stories = country.testimonials.map((story) => ({ name: story.studentName, destination: country.name, slug: country.slug, flag: country.flag, quote: story.quote, image: story.avatar || "", visaGranted: story.visaGranted, sourceUrl: story.sourceUrl }));

  return <div className={`country-page ${styles.page}`}>
    <Navbar countries={allCountries} />
    <main id="main-content" tabIndex={-1}>
      <section className="country-hero">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="country-breadcrumb"><Link href="/#destinations">Destinations</Link><Icon name="arrow" className="h-3 w-3" /><span aria-current="page">{country.name}</span></nav>
          <div className="country-hero-grid">
            <div className="country-hero-copy">
              <span className="country-eyebrow"><CountryFlag slug={country.slug} name={country.name} flag={country.flag} />YOUR WORLD OF POSSIBILITIES</span>
              <h1>{customTitle ? heroTitle : <>Your future,<br />in <span className="text-gradient-ocean">{name}.</span></>}</h1>
              <p className="country-hero-description">{intro}</p>
              <div className="country-hero-actions"><Link href={booking} className="btn-primary">Plan my journey<Icon name="arrow" className="h-4 w-4" /></Link>{visibleSections.length > 0 && <a href="#country-guide" className="country-text-link">Explore the guide<Icon name="arrow" className="h-4 w-4 rotate-90" /></a>}</div>
              <div className="country-hero-support"><span><Icon name="check" className="h-3.5 w-3.5" />Course guidance</span><span><Icon name="check" className="h-3.5 w-3.5" />Personal support</span></div>
            </div>
            <div className="country-hero-photo">
              <Image src={heroImage} alt={`Discover ${country.name}`} fill priority sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover" />
              <div className="country-photo-gradient" aria-hidden />
              <span className="country-photo-tag"><Icon name="compass" className="h-4 w-4" />A new perspective awaits</span>
              <div className="country-boarding-card"><Image src="/gallery/tie-logo.png" alt="TIE Nepal" width={42} height={42} /><div><span>Your journey starts here</span><strong>Nepal <Icon name="plane" className="h-4 w-4" /> {country.name}</strong></div><CountryFlag slug={country.slug} name={country.name} flag={country.flag} /></div>
            </div>
          </div>
          {facts.some(fact => fact.value) && <dl className="country-facts">
            {facts.filter(fact => fact.value).map(fact => <div key={fact.label}>
              <dt><Icon name={fact.icon} className="h-4 w-4" />{fact.label}</dt>
              <dd>{fact.href
                ? <a className="text-ocean underline underline-offset-4" href={fact.href}>{fact.value}</a>
                : fact.value}</dd>
            </div>)}
          </dl>}
        </div>
      </section>

      {visibleSections.length > 0 && <section id="country-guide" className="country-guide-section container-x">
        <div className="country-section-heading"><span className="eyebrow">THE DESTINATION GUIDE</span><h2>Make yourself <span className="text-gradient-ocean">at home.</span></h2><p>Compare study options, check costs and plan your application.</p></div>
        <div className="country-content-grid">
          <div className="min-w-0">
            <CountryGuide key={country.slug} sections={visibleSections} />
            {detail && <a className={styles.officialLink} href={detail.officialGuide} target="_blank" rel="noopener noreferrer">
              <Icon name="shield" className="h-5 w-5 shrink-0" />
              <span>Official visa guidance from {detail.authority}<span className="sr-only"> (opens in a new tab)</span></span>
              <Icon name="arrow" className="ml-auto h-4 w-4 shrink-0 -rotate-45" />
            </a>}
          </div>
          <aside className="country-planner">
            <span className="country-planner-icon"><Icon name="compass" className="h-6 w-6" /></span>
            <span className="eyebrow">YOUR NEXT STEP</span>
            <h2>A little guidance.<br />A world of difference.</h2>
            <p>You bring the ambition. We’ll help you choose the course, prepare your application and plan the journey.</p>
            <ul>{["Talk through your goals", "Find your course & university", "Create your application plan"].map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ul>
            <Link href={booking} className="btn-primary w-full">Book a free consultation<Icon name="arrow" className="h-4 w-4" /></Link>
            <span className="country-planner-note">Your next chapter starts with a conversation.</span>
          </aside>
        </div>
      </section>}

      {country.universities.length > 0 && <section className="country-universities container-x" id="universities">
        <div className="country-section-heading"><span className="eyebrow">FIND YOUR FIT</span><h2>Big ideas start <span className="text-gradient-ocean">here.</span></h2><p>Explore universities in {name} with your TIE counsellor.</p></div>
        <div className="country-university-grid">{country.universities.map((university, index) => <article key={university.id} className="country-university-card"><div className="flex items-center justify-between"><Icon name="cap" className="h-7 w-7 text-ocean" /><span className="text-xs font-semibold text-mist-dim">{String(index + 1).padStart(2, "0")}</span></div><h3>{university.name}</h3>{university.ranking && <p className="text-xs text-ocean">{university.ranking}</p>}{university.description && <p>{university.description}</p>}<Link href={booking} aria-label={`Ask about ${university.name}`}>Ask a counsellor<Icon name="arrow" className="h-4 w-4" /></Link></article>)}</div>
      </section>}

      {faqItems.length > 0 && <section className="country-faq-section container-x" id="questions">
        <div className="country-section-heading"><span className="eyebrow">A LITTLE MORE CLARITY</span><h2>Good questions.<br /><span className="text-gradient-ocean">Clear answers.</span></h2><p>Still wondering about something?<br /><Link href={booking} className="country-text-link mt-4">Let’s talk it through<Icon name="arrow" className="h-4 w-4" /></Link></p></div>
        <div className="country-faqs">{faqItems.map((faq, index) => <details key={faq.id} className="country-faq"><summary><span className="country-faq-number">{String(index + 1).padStart(2, "0")}</span><h3>{faq.question}</h3><span className="country-faq-plus" aria-hidden>+</span></summary><div className="country-faq-answer"><p>{faq.answer}</p></div></details>)}</div>
      </section>}
      {stories.length > 0 && <Testimonials testimonials={stories} />}
      {alternatives.length > 0 && <section className="country-other container-x"><div><span className="eyebrow">KEEP EXPLORING</span><h2>A world of possibilities.</h2></div><div className="country-other-links">{alternatives.map((item) => <Link key={item.slug} href={`/country/${item.slug}`}><CountryFlag slug={item.slug} name={item.name} flag={item.flag} className="!h-4 !w-6" />{item.name}<Icon name="arrow" className="h-3.5 w-3.5" /></Link>)}</div></section>}
      <CTA country={country.slug} />
    </main>
    <Footer /><MobileBottomNav />
  </div>;
}
