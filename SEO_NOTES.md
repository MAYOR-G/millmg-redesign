# SEO Notes

- Every route has a unique title, description and canonical URL.
- The root layout supplies Open Graph and Twitter defaults.
- A generated MMG-branded Open Graph image is available at `/opengraph-image`.
- `sitemap.xml` and `robots.txt` are generated through Next.js metadata routes.
- Organization schema appears globally; service pages add Service schema.
- Every page contains one H1 and uses semantic section headings.
- Internal links connect services, sectors, supporting capabilities and enquiry routes.
- Image alt text describes manufacturing content rather than filenames.

Canonical URLs target `https://www.millmg.co.uk`. Change `siteUrl` in `src/data/company.ts` if the concept is deployed to a separate preview domain.
