/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { cpus: 3 },
  async redirects() {
    // Preserve entry points from the previous WordPress site.
    return [
      { source: "/contact", destination: "/book" },
      { source: "/about/:path*", destination: "/#about" },
      { source: "/test-preparation/:path*", destination: "/test-prep#programs" },
      { source: "/services/course-application", destination: "/services#university-applications" },
      { source: "/services/is-there-any-online-appoint-form", destination: "/book" },
      { source: "/testimonials/:path*", destination: "/#stories" },
      { source: "/destinations/denmark-2", destination: "/country/denmark" },
      { source: "/destinations/:slug(australia|canada|denmark|ireland|japan|new-zealand|uk|usa)", destination: "/country/:slug" },
      { source: "/destinations", destination: "/#destinations" },
    ].map(rule => ({ ...rule, permanent: true }));
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
    ] }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "scontent.fpkr1-1.fna.fbcdn.net" },
      { protocol: "https", hostname: "scontent.fna.fbcdn.net" },
    ],
  },
};

export default nextConfig;
