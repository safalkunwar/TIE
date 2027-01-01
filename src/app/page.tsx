import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Globe from "@/components/Globe";
import Destinations from "@/components/Destinations";
import DreamJourney from "@/components/DreamJourney";
import Testimonials from "@/components/Testimonials";
import VideoTestimonials from "@/components/VideoTestimonial";
import SocialProof from "@/components/SocialProof";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import { getDestinationTagline } from "@/data/destinationDetail";
import { isVideoUrl, isImageUrl } from "@/components/admin/media";
import prisma from "@/lib/db";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const dbCountries = await prisma.country.findMany({
    where: { published: true },
    include: {
      universities: { where: { published: true }, orderBy: { sortOrder: "asc" } },
      testimonials: { where: { published: true, visaGranted: true }, orderBy: { sortOrder: "asc" } },
    },
    orderBy: { sortOrder: "asc" },
  });

  // DB-backed video testimonials for the Proof section
  const videoTestimonials = await prisma.videoTestimonial.findMany({
    where: { published: true },
    orderBy: { displayOrder: "asc" },
  });

  // Cast to expected frontend type (Prisma returns nullable fields)
  const videoTestimonialsFormatted = videoTestimonials.filter(v => isVideoUrl(v.videoUrl) && isImageUrl(v.thumbnailUrl)).map((v) => ({
    ...v,
    personType: (v.personType as "student" | "parent") || "student",
    country: v.country || "Unknown",
    result: v.result ?? undefined,
    university: v.university ?? undefined,
    quote: v.quote ?? undefined,
  }));

  // Only pass published, visitor-facing fields to the interactive map.
  const countries = dbCountries.map((c) => ({
    slug: c.slug,
    name: c.name,
    flag: c.flag,
    tagline: getDestinationTagline(c.slug, c.tagline),
    intake: c.intake,
    language: c.language,
    topUniversities: c.universities.map((u) => u.name),
    image: c.image,
    accent: c.accent,
    lat: c.lat || 0,
    lng: c.lng || 0,
  }));

  // DB-backed testimonials for the homepage success stories section
  const testimonials = dbCountries.flatMap((c) =>
    c.testimonials.map((t) => ({
      name: t.studentName,
      destination: c.name,
      slug: c.slug,
      flag: c.flag,
      quote: t.quote,
      image: t.avatar || "",
      visaGranted: t.visaGranted,
      sourceUrl: t.sourceUrl,
    })),
  );

  return (
    <>
      <Navbar countries={countries} />
      <main id="main-content" tabIndex={-1}>
        <Hero countries={countries} />
        <Globe countries={countries} stories={testimonials} />
        <About />
        <Services />
        <Destinations countries={countries} />
        <DreamJourney />
        <Testimonials testimonials={testimonials} />
        <VideoTestimonials videos={videoTestimonialsFormatted} />
        <SocialProof />
        <CTA />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
