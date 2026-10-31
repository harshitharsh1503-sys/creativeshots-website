# CreativeShots Website — Insights, SEO, Portfolio & Motion Update

This package extends the existing static CreativeShots website while preserving the original homepage, service sections, brand assets and Cloudflare/GitHub deployment approach.

## Included
- Insights hub and three educational article pages.
- Portfolio hub with separate logo and product-advertisement/campaign galleries.
- 10 logo samples and 21 advertising/campaign samples supplied by the owner, optimized as WebP.
- Gallery filters, accessible image lightboxes, descriptive alt text and CollectionPage/ItemList structured data.
- Cinematic motion layer for page reveals, navigation, hover interactions and responsive portfolio cards; respects reduced-motion preferences.
- 21.5-second CreativeShots showreel embedded on the homepage, with a standalone MP4 in `assets/media/`.
- SEO metadata: canonical URLs, index directives, Open Graph, Twitter cards, and structured data for Organization, ProfessionalService, WebSite, VideoObject, Article, BreadcrumbList and CollectionPage.
- `robots.txt`, `sitemap.xml`, `llms.txt` and custom `404.html`.

## Deployment
1. Back up the existing GitHub `main` branch before replacing files.
2. Upload/commit the complete contents of this folder to the existing `main` branch of `creativeshots-website`.
3. Keep the existing Cloudflare deployment connection.
4. Check the homepage, Insights pages, portfolio galleries, video playback and mobile layout after deployment.
5. Verify the domain in Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml`.

## SEO notes
Technical SEO helps crawlers discover and understand the site but cannot guarantee top rankings, AI citations or Google Preferred Sources eligibility. Rankings depend on relevance, helpful original content, reputation, competition, links, user experience and ongoing quality. `llms.txt` is an emerging convention, not a confirmed ranking signal.

## Before public launch
- Review article drafts and ensure all portfolio samples are approved for public display.
- Confirm that `https://www.creativeshots.in/` is the preferred canonical host and redirects are configured consistently.
- Verify Search Console and Bing Webmaster Tools.
- Review contact details and social links.
