import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteCountry } from "@/lib/actions";
import { assertAdmin } from "@/lib/auth";
import prisma from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDestinationsPage() {
  await assertAdmin();
  const countries = await prisma.country.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return (
    <AdminLayout>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">All destinations ({countries.length})</h2>
        <Link href="/admin/destinations/new" className="rounded-lg bg-ocean px-4 py-3 text-sm font-semibold text-white">Add destination</Link>
      </div>
      <ul className="divide-y rounded-xl border bg-white shadow-sm">
        {countries.map(country => (
          <li key={country.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <strong>{country.flag} {country.name}</strong>
              <p className="mt-1 text-sm text-gray-600">{country.published ? "Published" : "Draft"}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {country.published && <Link href={`/country/${country.slug}`} className="rounded-md px-3 py-2 text-sm font-medium text-ocean">View</Link>}
              <Link href={`/admin/destinations/${country.id}/edit`} className="rounded-md bg-sky-50 px-3 py-2 text-sm font-medium text-ocean hover:bg-sky-100">Edit</Link>
              <form action={deleteCountry.bind(null, country.id)}>
                <DeleteButton message={`Permanently delete ${country.name} and all related universities, scholarships, FAQs and student stories? To keep these, set the destination to Draft instead.`}/>
              </form>
            </div>
          </li>
        ))}
        {!countries.length && <li className="p-5 text-gray-500">No destinations yet.</li>}
      </ul>
    </AdminLayout>
  );
}
