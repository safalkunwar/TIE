import DeleteButton from "@/components/admin/DeleteButton";
import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";
import {
  updateCountry,
  addUniversity,
  deleteUniversity,
  addScholarship,
  deleteScholarship,
  addFAQ,
  deleteFAQ,
  addTestimonial,
  deleteTestimonial,
  setTestimonialVisaStatus,
  toggleVisibility,
} from "@/lib/actions";

export default async function EditCountryPage({
  params,
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
  params: Promise<{ id: string }>;
}) {
  const { saved } = await searchParams;
  const { id: recordId } = await params;
  const token = await requireAdmin();
  if (!token) {
    redirect("/admin");
  }

  const country = await prisma.country.findUnique({
    where: { id: recordId },
    include: {
      universities: true,
      countryScholarships: true,
      faqs: true,
      testimonials: true,
    },
  });

  if (!country) {
    notFound();
  }

  async function saveChanges(formData: FormData) {
    "use server";
    await updateCountry(recordId, formData);
    redirect("/admin/destinations/" + recordId + "/edit?saved=1");
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 [overflow-wrap:anywhere]">
              <span>{country.flag}</span> Edit {country.name}
            </h1>
            <p className="text-sm text-gray-500">{country.published ? "Published" : "Draft"} · /country/{country.slug}</p>
          </div>
          <Link
            href="/admin/destinations"
            className="rounded bg-white px-3.5 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          >
            All destinations
          </Link>
        </div>

        {/* Two Column Layout: Main Info & Nested Lists */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          
          {/* Main Info Form (2 columns wide) */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">General Details</h2>
            <form action={saveChanges} className="space-y-6">
              {saved === "1" && <p role="status" className="text-sm font-semibold text-emerald-700">Destination changes saved.</p>}
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="country-name" className="block text-sm font-medium text-gray-700">Country Name</label>
                  <input
                    type="text"
                    name="name" id="country-name"
                    defaultValue={country.name}
                    required
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="country-flag" className="block text-sm font-medium text-gray-700">Flag Emoji</label>
                  <input
                    type="text"
                    name="flag" id="country-flag"
                    defaultValue={country.flag}
                    required
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="country-tagline" className="block text-sm font-medium text-gray-700">Tagline</label>
                <textarea
                  name="tagline" id="country-tagline"
                  rows={2}
                  defaultValue={country.tagline}
                  required
                  className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="country-tuition" className="block text-sm font-medium text-gray-700">Average Tuition Fee</label>
                  <input
                    type="text"
                    name="tuition" id="country-tuition"
                    defaultValue={country.tuition}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                    placeholder="e.g. $20,000 - $45,000 / yr"
                  />
                </div>
                <div>
                  <label htmlFor="country-intake" className="block text-sm font-medium text-gray-700">Intakes</label>
                  <input
                    type="text"
                    name="intake" id="country-intake"
                    defaultValue={country.intake}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                    placeholder="e.g. Feb & Jul"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="country-language" className="block text-sm font-medium text-gray-700">Language Requirement</label>
                  <input
                    type="text"
                    name="language" id="country-language"
                    defaultValue={country.language}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                    placeholder="e.g. English (IELTS/PTE)"
                  />
                </div>
                <div>
                  <label htmlFor="country-accent" className="block text-sm font-medium text-gray-700">Accent Color</label>
                  <input
                    type="text"
                    name="accent" id="country-accent"
                    defaultValue={country.accent}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="country-workWhileStudying" className="block text-sm font-medium text-gray-700">Work While Studying</label>
                  <input
                    type="text"
                    name="workWhileStudying" id="country-workWhileStudying"
                    defaultValue={country.workWhileStudying}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="country-postStudyWork" className="block text-sm font-medium text-gray-700">Post Study Work rights</label>
                  <input
                    type="text"
                    name="postStudyWork" id="country-postStudyWork"
                    defaultValue={country.postStudyWork}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="country-scholarships" className="block text-sm font-medium text-gray-700">Scholarship Description</label>
                <textarea
                  name="scholarships" id="country-scholarships"
                  rows={2}
                  defaultValue={country.scholarships}
                  className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="country-visaPathway" className="block text-sm font-medium text-gray-700">Visa Pathway</label>
                <textarea
                  name="visaPathway" id="country-visaPathway"
                  rows={2}
                  defaultValue={country.visaPathway}
                  className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="country-image" className="block text-sm font-medium text-gray-700">Hero Image URL</label>
                <input
                  type="text"
                  name="image" id="country-image"
                  placeholder="/destinations/photo.jpg"
                  defaultValue={country.image}
                  className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="country-lat" className="block text-sm font-medium text-gray-700">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    name="lat" id="country-lat"
                    min={-90}
                    max={90}
                    defaultValue={country.lat ?? ""}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="country-lng" className="block text-sm font-medium text-gray-700">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    name="lng" id="country-lng"
                    min={-180}
                    max={180}
                    defaultValue={country.lng ?? ""}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="country-sortOrder" className="block text-sm font-medium text-gray-700">Sort Order</label>
                  <input
                    type="number"
                    name="sortOrder" id="country-sortOrder"
                    min={-2147483648}
                    max={2147483647}
                    defaultValue={country.sortOrder}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="country-published" className="block text-sm font-medium text-gray-700">Visibility</label>
                  <select
                    name="published" id="country-published"
                    defaultValue={country.published ? "true" : "false"}
                    className="mt-1 block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm"
                  >
                    <option value="true">Published (visible publicly)</option>
                    <option value="false">Hidden (draft)</option>
                  </select>
                </div>
              </div>

              <div className="border-t pt-5">
                <button
                  type="submit"
                  className="rounded-md bg-ocean px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-ocean-deep"
                >
                  Save General Changes
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar: Nested Relational Lists */}
          <div className="min-w-0 space-y-8 [overflow-wrap:anywhere]">
            
            {/* Top Universities */}
            <div className="bg-white p-6 rounded-2xl shadow space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Top Universities</h3>
              <ul data-lenis-prevent className="divide-y divide-gray-100 max-h-48 overflow-y-auto space-y-2">
                {country.universities.map((uni) => (
                  <li key={uni.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm text-gray-800">
                    <span>{uni.name}</span>
                    <div className="flex items-center gap-2">
                      <form action={toggleVisibility.bind(null, country.id, "university", uni.id, !uni.published)}>
                        <button type="submit" className={`text-xs ${uni.published ? "text-emerald-600" : "text-slate-400"}`}>
                          {uni.published ? "Visible" : "Hidden"}
                        </button>
                      </form>
                      <form action={deleteUniversity.bind(null, uni.id, country.id)}>
                        <DeleteButton label="Remove" message="Permanently remove this item from the destination?" />
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
              <form action={addUniversity.bind(null, country.id)} className="pt-2 flex gap-2">
                <input
                  type="text"
                  name="name"
                  required
                  aria-label="New University" placeholder="New University"
                  className="min-w-0 flex-1 rounded-md border-0 py-1 px-2 text-xs text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-ocean"
                />
                <button type="submit" className="rounded bg-ocean px-2.5 py-1 text-xs font-semibold text-white hover:bg-ocean-deep">
                  Add
                </button>
              </form>
            </div>

            {/* Scholarships */}
            <div className="bg-white p-6 rounded-2xl shadow space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Scholarships</h3>
              <ul data-lenis-prevent className="divide-y divide-gray-100 max-h-48 overflow-y-auto space-y-2">
                {country.countryScholarships.map((sch) => (
                  <li key={sch.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm text-gray-800">
                    <span>{sch.name}</span>
                    <form action={toggleVisibility.bind(null, country.id, "countryScholarship", sch.id, !sch.published)}>
                      <button type="submit" className="text-xs font-medium text-ocean">{sch.published ? "Hide" : "Publish"}</button>
                    </form>
                    <form action={deleteScholarship.bind(null, sch.id, country.id)}>
                      <DeleteButton label="Remove" message="Permanently remove this item from the destination?" />
                    </form>
                  </li>
                ))}
              </ul>
              <form action={addScholarship.bind(null, country.id)} className="pt-2 flex gap-2">
                <input
                  type="text"
                  name="name"
                  required
                  aria-label="New Scholarship" placeholder="New Scholarship"
                  className="min-w-0 flex-1 rounded-md border-0 py-1 px-2 text-xs text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-ocean"
                />
                <button type="submit" className="rounded bg-ocean px-2.5 py-1 text-xs font-semibold text-white hover:bg-ocean-deep">
                  Add
                </button>
              </form>
            </div>

            {/* FAQs */}
            <div className="bg-white p-6 rounded-2xl shadow space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">FAQs</h3>
              <ul data-lenis-prevent className="divide-y divide-gray-100 max-h-48 overflow-y-auto space-y-2">
                {country.faqs.map((faq) => (
                  <li key={faq.id} className="py-2 text-sm text-gray-800 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold">{faq.question}</span>
                      <div className="flex items-center gap-2">
                        <form action={toggleVisibility.bind(null, country.id, "faq", faq.id, !faq.published)}>
                          <button type="submit" className={`text-xs ${faq.published ? "text-emerald-600" : "text-slate-400"}`}>
                            {faq.published ? "Visible" : "Hidden"}
                          </button>
                        </form>
                        <form action={deleteFAQ.bind(null, faq.id, country.id)}>
                          <DeleteButton label="Remove" message="Permanently remove this item from the destination?" />
                        </form>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <form action={addFAQ.bind(null, country.id)} className="pt-2 space-y-2">
                <input
                  type="text"
                  name="question"
                  required
                  aria-label="Question" placeholder="Question"
                  className="w-full rounded-md border-0 py-1 px-2 text-xs text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-ocean"
                />
                <textarea
                  name="answer"
                  required
                  rows={2}
                  aria-label="Answer" placeholder="Answer"
                  className="w-full rounded-md border-0 py-1 px-2 text-xs text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-ocean"
                />
                <button type="submit" className="w-full rounded bg-ocean px-2.5 py-1 text-xs font-semibold text-white hover:bg-ocean-deep">
                  Add FAQ
                </button>
              </form>
            </div>

            {/* Testimonials */}
            <div className="bg-white p-6 rounded-2xl shadow space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Student stories</h3>
              <p className="text-xs text-gray-500">Published stories marked as visa granted appear in the success carousel. Confirm the student’s approval before enabling this status.</p>
              <ul data-lenis-prevent className="divide-y divide-gray-100 max-h-48 overflow-y-auto space-y-2">
                {country.testimonials.map((tt) => (
                  <li key={tt.id} className="py-2 text-sm text-gray-800 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold">{tt.studentName}</span>
                      <div className="flex items-center gap-2">
                        <form action={toggleVisibility.bind(null, country.id, "testimonial", tt.id, !tt.published)}>
                          <button type="submit" className={`text-xs ${tt.published ? "text-emerald-600" : "text-slate-400"}`}>
                            {tt.published ? "Visible" : "Hidden"}
                          </button>
                        </form>
                        <form action={deleteTestimonial.bind(null, tt.id, country.id)}>
                          <DeleteButton label="Remove" message="Permanently remove this item from the destination?" />
                        </form>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2">{tt.quote}</p>
                    {tt.sourceUrl && /^https:\/\//i.test(tt.sourceUrl) && <a className="text-xs text-ocean underline underline-offset-2" href={tt.sourceUrl} target="_blank" rel="noopener noreferrer">Review original source</a>}
                    <form action={setTestimonialVisaStatus.bind(null, tt.id, country.id, !tt.visaGranted)}>
                      <button type="submit" className="text-xs font-semibold text-ocean underline underline-offset-2">{tt.visaGranted ? "Visa granted · remove status" : "Confirm visa granted"}</button>
                    </form>
                  </li>
                ))}
              </ul>
              <form action={addTestimonial.bind(null, country.id)} className="pt-2 space-y-2">
                <input
                  type="text"
                  name="studentName"
                  required
                  aria-label="Student name" placeholder="Student name"
                  className="w-full rounded-md border-0 py-1 px-2 text-xs text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-ocean"
                />
                <textarea
                  name="quote"
                  required
                  rows={2}
                  aria-label="Quote" placeholder="Quote"
                  className="w-full rounded-md border-0 py-1 px-2 text-xs text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-ocean"
                />
                <input
                  type="text"
                  name="avatar"
                  aria-label="Avatar image URL (optional)" placeholder="Avatar image URL (optional)"
                  className="w-full rounded-md border-0 py-1 px-2 text-xs text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-ocean"
                />
                <label className="block text-xs font-medium text-gray-700">Story source URL (optional)
                  <input type="url" name="sourceUrl" placeholder="https://..." className="mt-1 w-full rounded-md border px-2 py-1 text-xs" />
                </label>
                <label className="flex items-start gap-2 text-xs text-gray-700">
                  <input type="checkbox" name="visaGranted" className="mt-0.5" />
                  I confirm this student has been granted a visa.
                </label>
                <button type="submit" className="w-full rounded bg-ocean px-2.5 py-1 text-xs font-semibold text-white hover:bg-ocean-deep">
                  Add student story
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
