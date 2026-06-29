# Vercel Deploy Notes

This project is a static HTML site. Vercel can host it without a build step.

## What is already prepared

- `vercel.json` recreates the clean public URLs that were previously handled by `.htaccess`.
- The contact form prepares a local email draft and does not post visitor data to a third-party form endpoint.
- Canonical tags, `robots.txt`, and `sitemap.xml` already point at `https://viajesaindia.in`.

## Before production

1. Replace the GA placeholder in `js/site-config.js` if you want analytics.
2. In Vercel, add both `viajesaindia.in` and `www.viajesaindia.in`.
3. Make `viajesaindia.in` the primary domain and redirect `www` to it.

## DNS pattern

- Apex domain: point `@` to the A record Vercel shows for the project.
- `www`: point it to the CNAME Vercel shows for the project.

Always use the exact DNS values Vercel shows in the project domain settings for your account.
