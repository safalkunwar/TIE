# TIE Nepal launch

This is a Next.js application with a SQLite content database. Use a single long-running Node.js instance with durable storage and HTTPS. Build from the supplied source archive. Keep the source, database, backups, and configuration outside the web root. Only the Next.js server and the uploads directory should be reachable through the proxy.

## Prepare the host

1. Install Node.js 22 and npm. Run `npm ci` with development dependencies available during the build.
2. On first install only, use the separately supplied, approved release content database (not stored in this public repository) at a private persistent path outside the public directory. Never overwrite a live database with a release copy. Back up the live database and uploaded media before each upgrade. Import approved student records using the provided import script and deploy approved media separately. The local workspace database and source-verification file are not included.
3. Provide `DATABASE_URL` at build time and runtime. For example, use `file:/srv/tie/data/content.db` on Linux. For a local preview, copy `.env.example` to `.env` if no local config exists. The relative path resolves from the Prisma schema directory.
4. Set `ADMIN_SECRET` in the host's secret store to a unique password-manager-generated random value of at least 32 characters. The admin signs in with this value. Rotating it invalidates existing sessions. Keep it out of version control and client-side variables.
5. Mount a writable persistent directory at `public/uploads`. Configure the HTTPS reverse proxy to serve `/uploads/` from that directory, with directory listing and script execution disabled. Set a 51 MiB request limit for uploads and rate-limit admin sign-in. Ensure the app can write to the database directory and Next.js cache. Forward the original host and protocol. Keep byte ranges enabled for the homepage video.

## Check and start

Run these commands from the project root in order.

```sh
npm run release:check
npm run lint
npm run typecheck
npm run check:globe
npm run build
npm start -- --hostname 127.0.0.1 --port 3027
```

In another terminal run both checks against the loopback port.

```sh
node scripts/smoke.mjs http://127.0.0.1:3027
node scripts/audit.mjs http://127.0.0.1:3027
```

The first checks the original eight country routes, booking, access controls, redirects, missing pages and video seeking. Update its country list if the published destinations change. The second follows the sitemap and checks internal links, section targets, booking choices, page metadata and local assets. Neither sends a consultation request.

## Owner sign-off

- Confirm the Pokhara office details, WhatsApp number, email, service offerings and destination guidance. The consultation form prepares a request. Staff must reply to confirm a time.
- Confirm publication permission for student stories, photos and accreditation documents. An older sample entry used a still photo in the video field. Keep it unpublished. Only add approved videos with a matching thumbnail.
- Verify admin sign-in and sign-out over HTTPS. Check that a newly uploaded image remains available after restart. Keep a private backup of the previous release and restore its matching database and media if rolling back.
- The canonical domain is `https://tienepal.com`. Before changing DNS, back up the old site, verify its most visited URLs against the redirects in `next.config.mjs`, and check the site on a real phone. After switching traffic, verify HTTPS, the canonical hostname, `/robots.txt`, `/sitemap.xml`, consultation links, and the original video on mobile data. Keep the previous release and DNS settings available for rollback.
