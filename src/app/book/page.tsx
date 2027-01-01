import { pageMetadata } from "@/lib/seo";
import prisma from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookConsultation from "@/components/book/BookConsultation";
import MobileBottomNav from "@/components/MobileBottomNav";
import { testPrepPrograms } from "@/data/testPrep";
import { consultationTopics } from "@/components/book/topics";

export const metadata = pageMetadata(
  "/book",
  "Book a Consultation",
  "Request a free video call, phone call or office visit with TIE Nepal in Pokhara. Ask about study destinations, test preparation and applications.",
);

type BookingQuery = Partial<Record<"exam" | "country" | "topic", string | string[]>>;

export default async function BookPage({ searchParams }: { searchParams: Promise<BookingQuery> }) {
  const { exam, country, topic } = await searchParams;
  const countries = await prisma.country.findMany({
    where: { published: true },
    select: { slug: true, name: true, flag: true },
    orderBy: { sortOrder: "asc" },
  });

  const exams = testPrepPrograms.map(({ slug, name }) => ({ slug, name }));
  const selectedExam = exams.find(item => item.slug === exam)?.slug;
  const selectedCountry = countries.find(item => item.slug === country)?.slug;
  const selectedTopic = consultationTopics.find(item => item.slug === topic)?.slug;

  return (
    <>
      <Navbar countries={countries} />
      <main id="main-content" tabIndex={-1}>
        <BookConsultation
          key={`${selectedExam}-${selectedCountry}-${selectedTopic}`}
          exams={exams}
          destinations={countries}
          initialTopic={selectedExam ?? selectedTopic}
          initialCountry={selectedCountry}
        />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
