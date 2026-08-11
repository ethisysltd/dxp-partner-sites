# DXP partner sites (Ethisys)

Four self-contained static sites — one per DXP/CMS platform Ethisys delivers —
generated from a single generator into `dist/<key>/`:

| Domain | Key | Platform |
| --- | --- | --- |
| kentico.partners | kentico | Xperience by Kentico (.NET DXP) |
| kontent.partners | kontent | Kontent.ai (headless CMS) |
| umbraco.partners | umbraco | Umbraco (.NET CMS) |
| uniform.agency | uniform | Uniform (composable DXP) |

Each page is self-contained (inline CSS, data-URI favicon) with Organization +
ProfessionalService + Service + FAQPage + WebSite JSON-LD, robots.txt and
sitemap.xml, tied to the Ethisys entity.

## Build

```
npm run build      # -> dist/<key>/index.html (+ robots.txt, sitemap.xml)
```

No dependencies — plain Node (`scripts/generate.mjs`). Edit content in the
`DATA` array there.

## Hosting

One Azure Static Web App (Free) per domain, Azure DNS, custom domains apex + www.
CI (`.github/workflows/deploy.yml`) auto-deploys each `dist/<key>` on push to
`main` via per-site `AZURE_SWA_TOKEN_*` secrets.
