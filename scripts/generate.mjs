/**
 * DXP partner sites generator (Ethisys).
 *
 * One self-contained (inline CSS, no external assets) HTML page per domain into
 * dist/<key>/index.html. Each domain is its own focused site for a DXP/CMS
 * platform Ethisys delivers, tied to the Ethisys entity.
 *
 *   kentico.partners  -> dist/kentico/index.html   (Xperience by Kentico)
 *   kontent.partners  -> dist/kontent/index.html   (Kontent.ai headless CMS)
 *   umbraco.partners  -> dist/umbraco/index.html   (Umbraco .NET CMS)
 *   uniform.agency    -> dist/uniform/index.html   (Uniform composable DXP)
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, "..", "dist");

const AI = "https://www.artificialintelligence.agency";
const ORG = {
  "@type": "Organization",
  "@id": `${AI}/#organization`,
  name: "Ethisys",
  legalName: "Ethisys Ltd",
  url: AI,
  sameAs: [
    "https://ethisys.co.uk/",
    "https://www.linkedin.com/company/ethisys/",
    "https://find-and-update.company-information.service.gov.uk/company/11371203",
    "https://github.com/ethisysltd",
    "https://x.com/ethisys",
  ],
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const faviconFor = (acc, letter) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230a0f1c'/%3E%3Ctext x='16' y='23' font-family='Arial,sans-serif' font-weight='bold' font-size='19' fill='${acc.replace("#", "%23")}' text-anchor='middle'%3E${letter}%3C/text%3E%3C/svg%3E`;

const cssFor = (acc) => `
:root{--bg:#0a0f1c;--panel:#0f1626;--line:#1e2a42;--txt:#e6ebf5;--muted:#93a2bd;--acc:${acc};--gold:#ccb17d}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--txt);font:16px/1.7 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--acc);text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:920px;margin:0 auto;padding:0 22px}
header{border-bottom:1px solid var(--line);position:sticky;top:0;background:rgba(10,15,28,.85);backdrop-filter:blur(8px);z-index:10}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:62px;gap:16px}
.brand{font-weight:800;letter-spacing:.12em;color:var(--gold);font-size:15px}.brand span{color:var(--muted);font-weight:600}
nav.top{display:flex;gap:18px;font-size:14px;flex-wrap:wrap}nav.top a{color:var(--muted)}nav.top a:hover{color:var(--txt);text-decoration:none}
.hero{padding:72px 0 44px}
.eyebrow{color:var(--acc);font-size:13px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;margin:0 0 14px}
h1{font-size:clamp(34px,6vw,54px);line-height:1.08;margin:0 0 16px;font-weight:800;letter-spacing:-.02em}
.tag{font-size:clamp(18px,2.5vw,22px);margin:0 0 14px;font-weight:600}
.intro{color:var(--muted);font-size:18px;max-width:720px;margin:0 0 26px}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--gold);color:#0a0f1c;font-weight:700;padding:12px 22px;border-radius:999px;font-size:15px}
.btn:hover{opacity:.9;text-decoration:none}.btn.ghost{background:transparent;color:var(--acc);border:1px solid var(--line)}
section.block{padding:34px 0;border-top:1px solid var(--line)}
h2{font-size:clamp(24px,3.5vw,30px);margin:0 0 14px;font-weight:750;letter-spacing:-.01em}
p{color:var(--muted);margin:0 0 14px}
ul.checks{list-style:none;padding:0;margin:18px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:12px}
ul.checks li{display:flex;gap:10px;color:var(--txt);font-size:15px}
ul.checks li::before{content:"";flex:0 0 18px;height:18px;margin-top:3px;border-radius:50%;background:radial-gradient(circle at 50% 45%,transparent 42%,var(--acc) 44%,var(--acc) 55%,transparent 57%)}
@media(max-width:640px){ul.checks{grid-template-columns:1fr}}
details{border:1px solid var(--line);background:var(--panel);border-radius:12px;padding:16px 18px;margin:0 0 12px}
details summary{cursor:pointer;font-weight:650;color:var(--txt);list-style:none}details summary::-webkit-details-marker{display:none}
details summary::before{content:"+";color:var(--acc);font-weight:800;margin-right:10px}details[open] summary::before{content:"–"}
details p{margin:14px 0 0}
.cta{text-align:center;padding:56px 0}.cta h2{margin-bottom:10px}
footer{border-top:1px solid var(--line);color:var(--muted);font-size:14px;padding:28px 0 40px}
footer .wrap{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;justify-content:space-between}footer a{color:var(--muted)}
`;

function page(d) {
  const url = `https://${d.domain}`;
  const sections = d.sections
    .map((s, i) => `
        <section class="block"${s.id ? ` id="${s.id}"` : ""}${i % 2 ? ' style="background:#0c1322"' : ""}>
            <div class="wrap">
                <h2>${s.h2}</h2>
                ${(s.paras || []).map((p) => `<p>${p}</p>`).join("\n                ")}
                ${s.bullets ? `<ul class="checks">${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
            </div>
        </section>`)
    .join("");
  const faqs = d.faqs.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("\n                ");
  const jsonLd = [
    { "@context": "https://schema.org", "@type": ["Organization", "ProfessionalService"], ...ORG, description: d.metaDesc, url: `${url}/`, areaServed: ["GB", "Worldwide"], knowsAbout: d.knowsAbout },
    { "@context": "https://schema.org", "@type": "Service", name: d.serviceName, serviceType: d.serviceType, provider: { "@id": ORG["@id"] }, areaServed: ["GB", "Worldwide"], url: `${url}/` },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "WebSite", url: `${url}/`, name: `${d.brandLabel} — Ethisys`, publisher: { "@id": ORG["@id"] } },
  ];
  return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${esc(d.metaTitle)}</title>
    <meta name="description" content="${esc(d.metaDesc)}">
    <link rel="canonical" href="${url}/">
    <meta name="robots" content="index,follow">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Ethisys">
    <meta property="og:title" content="${esc(d.metaTitle)}">
    <meta property="og:description" content="${esc(d.metaDesc)}">
    <meta property="og:url" content="${url}/">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="${faviconFor(d.acc, d.letter)}">
    <style>${cssFor(d.acc)}</style>
    ${jsonLd.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join("\n    ")}
</head>
<body>
    <header><div class="wrap">
        <a class="brand" href="${AI}">ETHISYS <span>/ ${d.chip}</span></a>
        <nav class="top">${d.nav.map((n) => `<a href="${n[1]}">${n[0]}</a>`).join("")}<a href="${AI}">AI Agency</a></nav>
    </div></header>
    <main>
        <div class="hero"><div class="wrap">
            <p class="eyebrow">${d.eyebrow}</p>
            <h1>${d.h1}</h1>
            <p class="tag">${d.tag}</p>
            <p class="intro">${d.intro}</p>
            <a class="btn" href="${AI}/#contact">Talk to Ethisys →</a>
        </div></div>
        ${sections}
        <section class="block" id="faq"><div class="wrap">
            <h2>Frequently asked questions</h2>
            ${faqs}
        </div></section>
        <section class="cta"><div class="wrap">
            <h2>${d.ctaH2}</h2>
            <p class="intro" style="margin-inline:auto;text-align:center">${d.ctaText}</p>
            <a class="btn" href="${AI}/#contact">Talk to Ethisys →</a>
            &nbsp;&nbsp;
            <a class="btn ghost" href="https://sitecore.agency">DXP &amp; CMS expertise →</a>
        </div></section>
    </main>
    <footer><div class="wrap">
        <span>${d.brandLabel} by <a href="${AI}">Ethisys</a> · &copy; <span id="y"></span> Ethisys Ltd</span>
        <span><a href="${AI}">artificialintelligence.agency</a> · <a href="https://ethisys.co.uk/">ethisys.co.uk</a></span>
    </div></footer>
    <script>document.getElementById('y').textContent=new Date().getFullYear()</script>
</body>
</html>`;
}

// ---- content ---------------------------------------------------------------
const DATA = [
  {
    key: "kentico", domain: "kentico.partners", acc: "#F05A22", letter: "K", chip: "Kentico",
    eyebrow: "Xperience by Kentico", brandLabel: "Kentico partner",
    nav: [["What we do", "#services"], ["FAQs", "#faq"]],
    metaTitle: "Kentico Partner | Xperience by Kentico Agency | Ethisys",
    metaDesc: "Ethisys is a Kentico partner agency. We implement, upgrade and support Xperience by Kentico and Kentico Xperience 13 — builds, migrations, integrations and digital marketing on the .NET DXP.",
    h1: "Your Kentico Partner",
    tag: "Xperience by Kentico implementation, migration and support — done properly.",
    intro: "Ethisys is a Kentico partner agency. We design, build, upgrade and support digital experiences on Xperience by Kentico — the .NET digital experience platform (DXP) — and migrate legacy Kentico Xperience 13 and Kentico CMS sites onto it.",
    serviceName: "Xperience by Kentico implementation and support", serviceType: "Kentico DXP",
    knowsAbout: ["Kentico", "Xperience by Kentico", "Kentico Xperience 13", "Kentico CMS", "Digital Experience Platform", "DXP", "ASP.NET Core", "Content management", "Digital marketing automation"],
    sections: [
      { h2: "What is Xperience by Kentico?", paras: ["Xperience by Kentico is Kentico's current digital experience platform (DXP): a single .NET product that combines content management, digital marketing and commerce. It succeeds Kentico Xperience 13 (and the older Kentico CMS / EMS) with a modern, cloud-first, ASP.NET Core architecture.", "It brings together a content hub and reusable content, Page Builder, email and marketing automation, forms, personalization and A/B testing, and a headless Content Delivery API — so teams can run traditional, headless or hybrid sites from one platform."] },
      { h2: "What we do with Kentico", id: "services", bullets: ["Xperience by Kentico builds and site launches", "Upgrades & migrations from Kentico Xperience 13 / Kentico CMS", "Content modelling, Page Builder & reusable content", "Digital marketing — email, automation, forms, personalization", "Headless & hybrid with the Content Delivery API", "Integrations — CRM, commerce, payment, search, analytics", "Azure hosting, performance & security hardening", "Ongoing support, SLAs and platform maintenance"] },
      { h2: "Migrating to Xperience by Kentico", paras: ["Xperience by Kentico is a re-platform, not an in-place upgrade, from Kentico Xperience 13 — the data model, APIs and front-end approach have changed. We de-risk that move: auditing your current build, mapping content and features, migrating content and media, and rebuilding templates and integrations on ASP.NET Core so you land on a clean, supportable platform."] },
      { h2: "Why Ethisys", paras: ["We're a .NET and DXP specialist — we deliver Kentico alongside Sitecore, Umbraco, Kontent.ai and composable stacks — so we bring senior engineers, enterprise-grade quality and honest advice about when Kentico is the right platform, at better value than large agencies."] },
    ],
    faqs: [
      { q: "What is Xperience by Kentico?", a: "Kentico's current .NET digital experience platform (DXP) combining content management, digital marketing and commerce on ASP.NET Core. It succeeds Kentico Xperience 13 and the older Kentico CMS/EMS." },
      { q: "Can you upgrade us from Kentico Xperience 13?", a: "Yes. Moving from Kentico Xperience 13 to Xperience by Kentico is a re-platform rather than an in-place upgrade — we audit, map and migrate content, then rebuild templates and integrations on the new architecture." },
      { q: "Is Kentico built on .NET?", a: "Yes — Xperience by Kentico is built on ASP.NET Core. Ethisys is a .NET specialist, so this is core to how we build." },
      { q: "Can Kentico run headless?", a: "Yes — Xperience by Kentico exposes a Content Delivery API for headless and hybrid delivery. We build traditional, headless and hybrid sites on it." },
      { q: "Do you provide Kentico support?", a: "Yes — we offer ongoing support, SLAs, maintenance, security patching and enhancements for Kentico sites, including ones we didn't originally build." },
      { q: "Is Ethisys a Kentico partner?", a: "Yes — Ethisys is a Kentico partner agency delivering Xperience by Kentico implementation, migration and support for organisations in the UK and worldwide." },
    ],
    ctaH2: "Building on Kentico?", ctaText: "From a new Xperience by Kentico build to a migration off Kentico Xperience 13, Ethisys delivers Kentico end to end.",
  },
  {
    key: "kontent", domain: "kontent.partners", acc: "#E23D5B", letter: "K", chip: "Kontent.ai",
    eyebrow: "Kontent.ai headless CMS", brandLabel: "Kontent.ai partner",
    nav: [["What we do", "#services"], ["FAQs", "#faq"]],
    metaTitle: "Kontent.ai Partner | Headless CMS Agency | Ethisys",
    metaDesc: "Ethisys is a Kontent.ai partner agency. We design content models, build headless front-ends and integrate Kontent.ai — the composable, cloud-native headless CMS — with migration, governance and Web Spotlight.",
    h1: "Your Kontent.ai Partner",
    tag: "Composable, headless content on Kontent.ai — modelled, built and integrated.",
    intro: "Ethisys is a Kontent.ai partner agency. We design content models, build headless front-ends and integrate Kontent.ai — the cloud-native, composable headless CMS (formerly Kentico Kontent) — so your content powers any channel, cleanly and at scale.",
    serviceName: "Kontent.ai headless CMS implementation", serviceType: "Headless CMS",
    knowsAbout: ["Kontent.ai", "Kentico Kontent", "Headless CMS", "Composable CMS", "Content as a Service", "Delivery API", "Web Spotlight", "Content modelling", "Jamstack", "Next.js"],
    sections: [
      { h2: "What is Kontent.ai?", paras: ["Kontent.ai is a cloud-native, API-first headless CMS (formerly Kentico Kontent / Kentico Cloud). It separates content from presentation: editors manage structured content in a hosted content hub, and developers pull it into any front-end — website, app, kiosk or voice — through APIs.", "It provides structured content types and taxonomies, editorial workflows and multiple environments, multilingual content, a Delivery API (REST and GraphQL), a Management API, webhooks, custom elements, and Web Spotlight for in-context, visual editing."] },
      { h2: "What we do with Kontent.ai", id: "services", bullets: ["Content model & taxonomy design", "Headless front-ends in Next.js, React and .NET", "Migration from legacy or monolithic CMS to Kontent.ai", "Delivery API & GraphQL integration", "Web Spotlight in-context editing setup", "Workflows, roles and editorial governance", "Integrations — commerce, search, DAM, analytics", "Multichannel & multilingual delivery"] },
      { h2: "Why go headless with Kontent.ai", paras: ["Structured, presentation-agnostic content is reusable across every channel and future-proof against re-platforming. Kontent.ai gives editors a genuinely usable authoring experience — including visual, in-context editing via Web Spotlight — while developers get clean APIs and a composable architecture. Getting the content model right up front is what makes or breaks a headless build; that's where we start."] },
      { h2: "Why Ethisys", paras: ["We deliver Kontent.ai as part of a broader DXP and composable practice — alongside Umbraco, Uniform, Kentico and Sitecore — so we design content models that fit your real editorial and front-end needs, with senior engineers and enterprise-grade delivery at better value than large agencies."] },
    ],
    faqs: [
      { q: "What is Kontent.ai?", a: "A cloud-native, API-first headless CMS (formerly Kentico Kontent) that manages structured content in the cloud and delivers it to any channel via APIs, with editorial workflow, multiple environments and Web Spotlight visual editing." },
      { q: "What does 'headless' mean?", a: "The content management back end is decoupled from the presentation front end. Content is delivered as structured data via APIs, so the same content can power a website, app, or any other channel." },
      { q: "Which front-end frameworks can you use with Kontent.ai?", a: "Any — we commonly build with Next.js, React and .NET, consuming the Kontent.ai Delivery API (REST or GraphQL)." },
      { q: "Can you migrate us to Kontent.ai?", a: "Yes — we migrate content and media from legacy or monolithic CMS platforms to Kontent.ai, starting with a content model designed around your channels and editorial workflow." },
      { q: "What is Web Spotlight?", a: "Web Spotlight is Kontent.ai's in-context, visual editing experience that lets editors preview and edit pages as they'll appear, on top of a headless architecture. We configure it as part of a build." },
      { q: "Is Kontent.ai the same as Kentico Xperience?", a: "No — Kontent.ai is a standalone, cloud-native headless CMS. Xperience by Kentico is a full DXP. They share Kentico heritage but are different products; we deliver both." },
    ],
    ctaH2: "Going headless with Kontent.ai?", ctaText: "From content model to front-end and migration, Ethisys delivers Kontent.ai end to end.",
  },
  {
    key: "umbraco", domain: "umbraco.partners", acc: "#3544B1", letter: "U", chip: "Umbraco",
    eyebrow: "Umbraco .NET CMS", brandLabel: "Umbraco partner",
    nav: [["What we do", "#services"], ["FAQs", "#faq"]],
    metaTitle: "Umbraco Partner | Umbraco CMS Agency & Support | Ethisys",
    metaDesc: "Ethisys is an Umbraco partner agency. We build, upgrade and support Umbraco — the open-source .NET CMS — including Umbraco Cloud, headless, Umbraco Commerce, upgrades to the latest LTS, and integrations.",
    h1: "Your Umbraco Partner",
    tag: "Umbraco builds, upgrades and support on the open-source .NET CMS.",
    intro: "Ethisys is an Umbraco partner agency. We design, build, upgrade and support websites and applications on Umbraco — the friendly, open-source .NET CMS — from Umbraco Cloud and headless builds to Umbraco Commerce and complex integrations.",
    serviceName: "Umbraco CMS implementation, upgrades and support", serviceType: "Umbraco CMS",
    knowsAbout: ["Umbraco", "Umbraco CMS", "Umbraco Cloud", "Umbraco Heartcore", "Umbraco Commerce", "Umbraco Engage", "Content Delivery API", "ASP.NET Core", "Open-source CMS", "Headless CMS"],
    sections: [
      { h2: "What is Umbraco?", paras: ["Umbraco is a popular open-source content management system built on Microsoft .NET (ASP.NET Core). It's known for a clean, editor-friendly backoffice and the flexibility to build almost anything — from marketing sites to large, integrated platforms — with full control over the front-end.", "The ecosystem includes Umbraco Cloud (managed hosting with built-in deployment), Umbraco Heartcore (headless SaaS), a native Content Delivery API for headless and hybrid delivery, Umbraco Commerce for e-commerce, Umbraco Forms, and Umbraco Engage for personalization and marketing."] },
      { h2: "What we do with Umbraco", id: "services", bullets: ["Umbraco website & application builds", "Upgrades from Umbraco 7 / 8 to the latest LTS", "Migration to ASP.NET Core Umbraco", "Umbraco Cloud setup, deployment & hosting", "Headless & hybrid with the Content Delivery API / Heartcore", "Umbraco Commerce e-commerce builds", "Integrations — CRM, payment, search, marketing, DAM", "Support, SLAs, security patching & maintenance"] },
      { h2: "Umbraco upgrades & migrations", paras: ["Older Umbraco 7 and 8 sites run on the legacy .NET Framework and are out of, or nearing end of, support. Moving to a current Umbraco LTS on ASP.NET Core is a rebuild of templates and custom code, not a simple update — we audit your site, migrate content and media, and re-implement templates, packages and integrations so you land on a secure, supported version."] },
      { h2: "Why Ethisys", paras: ["We're a .NET specialist that delivers Umbraco alongside Sitecore, Kentico, Kontent.ai and composable stacks — so you get senior engineers, robust code, and straight advice on hosting, headless and commerce, at better value than large agencies. We support sites we didn't build, too."] },
    ],
    faqs: [
      { q: "What is Umbraco?", a: "Umbraco is an open-source content management system built on Microsoft .NET (ASP.NET Core), known for an editor-friendly backoffice and full flexibility over the front-end." },
      { q: "Is Umbraco free?", a: "The core CMS is free and open source. Some official add-ons (Umbraco Cloud hosting, Umbraco Commerce, Forms, Engage) are commercial. We help you choose what you actually need." },
      { q: "Can you upgrade our old Umbraco site?", a: "Yes. Umbraco 7 and 8 run on the legacy .NET Framework; moving to a current LTS on ASP.NET Core is effectively a rebuild. We audit, migrate content and re-implement templates and integrations." },
      { q: "Can Umbraco run headless?", a: "Yes — via the native Content Delivery API (v12+) or Umbraco Heartcore (headless SaaS). We build traditional, headless and hybrid Umbraco sites." },
      { q: "What is Umbraco Cloud?", a: "Umbraco Cloud is the official managed hosting and deployment platform for Umbraco, with built-in environments and deployment tooling. We set up and run projects on it." },
      { q: "Is Ethisys an Umbraco partner?", a: "Yes — Ethisys is an Umbraco partner agency delivering Umbraco builds, upgrades, commerce and support for organisations in the UK and worldwide." },
    ],
    ctaH2: "Building or upgrading on Umbraco?", ctaText: "From a new Umbraco build to an upgrade off Umbraco 7/8, Ethisys delivers Umbraco end to end.",
  },
  {
    key: "uniform", domain: "uniform.agency", acc: "#7C5CFC", letter: "U", chip: "Uniform",
    eyebrow: "Composable DXP · Uniform",
    brandLabel: "Uniform agency",
    nav: [["What we do", "#services"], ["FAQs", "#faq"]],
    metaTitle: "Uniform Agency | Composable DXP & Digital Experience | Ethisys",
    metaDesc: "Ethisys is a Uniform agency. We build composable digital experiences with Uniform — orchestrating headless CMS, commerce and search with visual editing and personalization, and migrating monolithic DXPs like Sitecore to composable.",
    h1: "Uniform Agency",
    tag: "Composable digital experiences — orchestrated with Uniform.",
    intro: "Ethisys is a Uniform agency. We build composable digital experiences with Uniform — the digital experience composition platform that adds visual editing, personalization and orchestration on top of your headless CMS, commerce and search, without a monolithic DXP.",
    serviceName: "Uniform composable DXP implementation", serviceType: "Composable DXP",
    knowsAbout: ["Uniform", "Digital Experience Composition", "Composable DXP", "Composable architecture", "MACH architecture", "Headless CMS", "Personalization", "Edge delivery", "Next.js", "Jamstack"],
    sections: [
      { h2: "What is Uniform?", paras: ["Uniform is a digital experience composition (DXC) platform. Instead of replacing your CMS, it sits on top of your composable stack and orchestrates it — letting teams visually compose pages from components, wire in content from any headless CMS, commerce and search, and add personalization and A/B testing, all delivered fast at the edge.", "It's the connective layer of a composable / MACH architecture: marketers get drag-and-drop visual editing and no-code personalization; developers keep a clean, component-based front-end and their choice of best-of-breed services."] },
      { h2: "What we do with Uniform", id: "services", bullets: ["Composable DXP strategy & architecture", "Uniform implementation & component libraries", "Visual editing / Canvas composition setup", "Connecting headless CMS, commerce, search & DAM", "Personalization & A/B testing without redeploys", "Edge-rendered front-ends in Next.js", "Migration from monolithic DXP (e.g. Sitecore) to composable", "Integration, delivery and ongoing support"] },
      { h2: "Composable, without the re-platform pain", paras: ["Going composable can feel risky — many best-of-breed pieces to integrate, and marketers worried about losing the visual editing and personalization a monolithic DXP gave them. Uniform closes that gap: it restores in-context editing and personalization on top of a composable stack. As a long-standing Sitecore agency, we know the monolithic DXP world intimately — which makes us well placed to move you to composable with Uniform without losing what worked."] },
      { h2: "Why Ethisys", paras: ["We combine deep DXP heritage (Sitecore, Kentico, Umbraco) with modern composable and headless delivery (Uniform, Kontent.ai, Next.js) — and we're an AI agency, so we bring AI-powered content and personalization too. Senior engineers, enterprise-grade delivery, better value than large agencies."] },
    ],
    faqs: [
      { q: "What is Uniform?", a: "Uniform is a digital experience composition (DXC) platform that orchestrates a composable stack — adding visual editing, personalization and A/B testing on top of your headless CMS, commerce and search, delivered at the edge." },
      { q: "Does Uniform replace my CMS?", a: "No — Uniform sits on top of and orchestrates your existing headless CMS, commerce and other services. It composes and personalizes experiences; it doesn't replace the systems that hold your content or products." },
      { q: "What is a composable DXP?", a: "A composable digital experience platform is assembled from best-of-breed, API-first services (CMS, commerce, search, DAM) rather than one monolithic suite — following MACH principles. Uniform is the orchestration and experience layer that ties them together." },
      { q: "Can Uniform do personalization?", a: "Yes — Uniform provides no-code personalization and A/B testing that marketers can run without developer redeploys, across a composable, edge-delivered front-end." },
      { q: "Can you migrate us from Sitecore to composable?", a: "Yes — as a long-standing Sitecore agency, we migrate monolithic DXPs to composable architectures with Uniform, preserving the visual editing and personalization teams rely on." },
      { q: "Is Ethisys a Uniform agency?", a: "Yes — Ethisys builds composable digital experiences with Uniform, combining DXP heritage with modern composable, headless and AI-powered delivery." },
    ],
    ctaH2: "Going composable with Uniform?", ctaText: "From composable strategy to a live, personalized front-end — and migration from a monolithic DXP — Ethisys delivers Uniform end to end.",
  },
];

await mkdir(dist, { recursive: true });
const robots = (domain) => `User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: https://${domain}/sitemap.xml\n`;
const sitemap = (domain) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://${domain}/</loc><lastmod>${process.env.BUILD_DATE || "2026-08-11"}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`;

for (const d of DATA) {
  const out = path.join(dist, d.key);
  await mkdir(out, { recursive: true });
  await writeFile(path.join(out, "index.html"), page(d), "utf8");
  await writeFile(path.join(out, "robots.txt"), robots(d.domain), "utf8");
  await writeFile(path.join(out, "sitemap.xml"), sitemap(d.domain), "utf8");
  console.log(`generated ${d.domain} -> dist/${d.key}/index.html`);
}
