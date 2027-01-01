import AdminLayout from "@/components/admin/AdminLayout";
import { assertAdmin } from "@/lib/auth";
import Link from "next/link";
import prisma from "@/lib/db";
import { Globe, Users, Video, Star, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await assertAdmin();
  // Get stats for the dashboard
  const [
    totalCountries,
    totalTestimonials,
    totalVideoTestimonials,
    featuredVideoTestimonials,
  ] = await Promise.all([
    prisma.country.count(),
    prisma.testimonial.count(),
    prisma.videoTestimonial.count(),
    prisma.videoTestimonial.count({ where: { featured: true } }),
  ]);

  return (
    <AdminLayout>
      {/* Stats Grid */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Destinations */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-ocean/10">
              <Globe className="h-5 w-5 text-ocean" />
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-gray-500">Published</span>
              <span className="ml-2 text-xs font-medium text-gray-500">
                {await prisma.country.count({ where: { published: true } })}
                /
                {totalCountries}
              </span>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Destinations
          </h3>
          <p className="text-4xl font-bold tracking-tight text-ocean">
            {totalCountries}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Countries where we help students study abroad
          </p>
          <Link
            href="/admin/destinations"
            className="mt-4 block text-sm font-medium text-ocean hover:text-ocean-deep"
          >
            Manage
          </Link>
        </Card>

        {/* Testimonials */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald/10">
              <Users className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-gray-500">Published</span>
              <span className="ml-2 text-xs font-medium text-gray-500">
                {await prisma.testimonial.count({ where: { published: true, visaGranted: true, country: { published: true } } })}
                /
                {totalTestimonials}
              </span>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Student Stories
          </h3>
          <p className="text-4xl font-bold tracking-tight text-emerald-600">
            {totalTestimonials}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Success stories from our students
          </p>
          <Link
            href="/admin/destinations"
            className="mt-4 block text-sm font-medium text-emerald-700 hover:text-emerald-600"
          >
            Manage
          </Link>
        </Card>

        {/* Video Testimonials */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue/10">
              <Video className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-gray-500">Featured</span>
              <span className="ml-2 text-xs font-medium text-gray-500">
                {featuredVideoTestimonials}
                /
                {totalVideoTestimonials}
              </span>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Video Testimonials
          </h3>
          <p className="text-4xl font-bold tracking-tight text-blue-600">
            {totalVideoTestimonials}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Video stories from students & parents
          </p>
          <Link
            href="/admin/video-testimonials"
            className="mt-4 block text-sm font-medium text-blue-700 hover:text-blue-600"
          >
            Manage
          </Link>
        </Card>

        {/* Featured Content */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-yellow/10">
              <Star className="h-5 w-5 text-yellow-700" />
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-gray-500">Featured</span>
              <span className="ml-2 text-xs font-medium text-gray-500">
                {featuredVideoTestimonials}
              </span>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Featured Content
          </h3>
          <p className="text-4xl font-bold tracking-tight text-yellow-700">
            {featuredVideoTestimonials}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Marked as featured in video testimonials
          </p>
          <Link
            href="/admin/video-testimonials"
            className="mt-4 block text-sm font-medium text-yellow-700 hover:text-yellow-500"
          >
            View All
          </Link>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2">
        <Link
          href="/admin/destinations/new"
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-ocean/10">
              <Plus className="h-5 w-5 text-ocean" />
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-gray-500">+1</span>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Add New Destination
          </h3>
          <p className="text-sm text-gray-600">
            Create a new country profile with universities, scholarships, etc.
          </p>
        </Link>

        <Link
          href="/admin/video-testimonials/new"
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-video/10">
              <Video className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-gray-500">+1</span>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Add New Video Testimonial
          </h3>
          <p className="text-sm text-gray-600">
            Upload or link a student or parent video.
          </p>
        </Link>


      </div>

    </AdminLayout>
  );
}
