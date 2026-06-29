## Launch Checklist

1. Replace the Google Analytics placeholder in `js/site-config.js`.
   Use your real GA4 measurement ID instead of `REPLACE_WITH_GA_MEASUREMENT_ID`.

2. Connect the final domain.
   Point the domain and `www` record to your hosting provider.

3. Enable HTTPS.
   Confirm the SSL certificate is active and force HTTPS redirects.

4. Upload the site files.
   Deploy the full project including `images/`, `css/`, `js/`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, and platform config such as `vercel.json` when using Vercel.

5. Confirm the destination image set.
   Key images now have readable names such as `golden-triangle-jaipur.jpg`, `varanasi-ghats.jpg`, `kerala-backwaters.jpg`, and `ladakh-spiti-monastery.jpg`.

6. Test the contact flow.
   Submit the form, confirm the visitor email app opens with the inquiry draft, and verify direct email/WhatsApp links.

7. Confirm contact links.
   Test `mailto:`, phone links, and WhatsApp links on desktop and mobile.

8. Verify SEO basics.
   Check page titles, descriptions, canonicals, clean URL rewrites, `robots.txt`, and `sitemap.xml` after deployment.

9. Confirm your hosting supports your route config.
   Apache hosting can use `.htaccess`; Vercel uses `vercel.json` for redirects and rewrites.

10. Confirm static asset caching.
   Apache hosting can use the `.htaccess` cache rules; Vercel serves static assets through its own CDN and route config.

11. Confirm image performance.
   Optimized `.webp` versions were generated for the key destination images. Keep the original `.jpg` files for social previews and fallback/reference.

12. Add analytics.
   Install Google Analytics and Google Search Console on the live domain.

13. Check favicon and app icons.
   Confirm the browser tab icon, mobile shortcut icon, and manifest load correctly.

14. Run a final responsive QA pass.
   Review homepage, tours, contact, thank-you, privacy, and terms pages on desktop and mobile.
