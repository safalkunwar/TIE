import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { company } from "@/data/company";

export default function CTA({ country, topic }: { country?: string; topic?: string }) {
  const booking = country ? "/book?country=" + country : topic ? "/book?topic=" + topic : "/book";
  const message = topic === "tests" ? "Hi TIE Nepal, I’d like help with test preparation." : "Hi TIE Nepal, I’d like to ask about studying abroad.";
  return (
    <section id="book" className="relative isolate overflow-hidden bg-[#0753bd] text-white">
      <div className="absolute inset-0 -z-10 bg-[url('/gallery/himalaya.webp')] bg-cover bg-bottom opacity-20 mix-blend-luminosity" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#064bb1] via-[#035ad6]/80 to-transparent" />
      <div className="container-x flex flex-col items-start justify-between gap-6 py-12 lg:flex-row lg:items-center lg:py-16">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-[-.045em] sm:text-4xl">Let’s plan your next step.</h2>
          <p className="mt-3 max-w-lg text-[15px] font-medium leading-relaxed text-blue-50">Talk to a counsellor in Pokhara, over the phone or by video.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href={booking} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#064aa7] shadow-lg hover:bg-blue-50">Book free consultation <ArrowUpRight size={17} /></Link>
          <a href={"https://wa.me/" + company.contact.whatsapp + "?text=" + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline"><MessageCircle size={19} /> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
