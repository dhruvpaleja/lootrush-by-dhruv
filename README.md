# LootRush corridor pages (concept)
Unsolicited concept by Dhruv Paleja, not affiliated with LootRush, Smelt Technologies Inc. or LootPay LLC. Not a financial service.

Live: https://lootrush-by-dhruv.chindhru.workers.dev

lootrush.com is one landing page. Checked 6 Dec 2026 in a browser: `/sitemap.xml` is an empty `<urlset>`, `/robots.txt` returns the app's 404 page, and the server HTML body is empty until JavaScript runs. Requests without a browser get Cloudflare's "Just a moment" page from where I tested, so it's worth checking that verified search and AI crawlers get through.

This site, in LootRush's own system (Space Grotesk, #7331ff on #05050c, their photos and card UI):
- Three finished corridor pages, each with its own URL, title, description and FAQPage schema: the Philippines (English), México and Argentina (Spanish), written only from claims on lootrush.com.
- A live sitemap builder: tap countries and watch sitemap.xml and the search snippet fill in.
- Prerendered HTML for every route, plus a generated sitemap.xml and robots.txt.

Built with Vite, React, Tailwind 4, framer-motion and lenis.

```
cd site && npm install && npm run build
```

Photos, the logo mark and product claims come from lootrush.com and belong to LootRush. Corridor copy is a draft for their compliance review.
