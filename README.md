# Alnur Masjid website

Clean Astro rebuild of Alnur Masjid's public website. The reviewed source is maintained in the public `alnurmasjid/alnur-website` repository. It is not deployed and is not connected to production DNS, Wix, Cloudflare, or tawk.to.

## Included

- Static English, Arabic (RTL), and Spanish routes
- Prayer and Jumuah priority layout using the existing Masjidal ID
- Real Alnur community photography in the hero and a repository-driven gallery that automatically discovers approved images added to or removed from `src/assets/gallery`
- A randomized multilingual welcome line beneath the full Alnur Mosque Islamic Center name
- Prominent Instagram, Facebook, and YouTube links immediately after the hero
- Restrained architecture-derived Islamic geometry, with decoration kept away from essential content
- Programs, events, services, leadership, resources, donations, contact, requests, feedback, and past-event content
- Lazy, consent-by-action tawk.to integration point; no widget loads until identifiers are supplied and a visitor deliberately opens it
- Responsive, keyboard-accessible, reduced-motion-aware design
- Static sitemap, robots file, legacy-route map, and Cloudflare Workers Static Assets configuration

## Publication gates

- Arabic and Spanish translations require human review.
- Program, personnel, Jumuah, donation, and contact details require content-owner confirmation.
- Alnur's authority to publish the retained community photos, logo, and two guide PDFs was confirmed by the project owner on 2026-08-07. Private consent/provenance records and a takedown process should remain operational requirements.
- A higher-resolution or vector original of the current logo is still needed; the small raster export is intentionally kept at header size.
- Decorative Arabic calligraphy is intentionally excluded unless reviewed text and appropriate artwork are supplied.
- tawk.to privacy, consent, retention, notification, deletion, export, and recovery behavior must pass preview testing.
- No production deployment or DNS change is authorized by this repository.

## Local commands

```text
npm install
npm run dev
npm run build
```

## Copyright

The repository is public for institutional transparency and maintenance. No open-source license is granted for Alnur's original code or content. See [COPYRIGHT.md](COPYRIGHT.md).
