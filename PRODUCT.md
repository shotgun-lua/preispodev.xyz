# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners of small businesses and personal brands in Ukraine and the CIS (shops, clinics, cafés, roasteries, local services, experts) who need an inexpensive turnkey website and do not have a web team. They arrive from a link, a referral or a search, usually on a phone, and decide in a minute or two whether this freelancer is worth writing to.

## Product Purpose

preispodev.xyz is the portfolio and price list of Arsen Vasiuta, a solo freelance web developer. It exists to turn a visitor into an email (or later Telegram) message about their project. Success: the visitor understands what is offered, sees real work, sees the price, and writes.

## Positioning

One person does the whole job: talks about the task, designs, codes, launches and stays in touch after. Prices are published openly and are low (from $40). The work samples are complete working sites with real features (catalogue filters, size finder, booking, Nova Poshta checkout), not static mock-ups.

## Operating Context

Visitors compare several freelancers and studios, often from a messenger link on a phone. Contact happens by email (Telegram slot exists in code, currently empty). The first conversation fixes the task, deadline and price; payment is usually half up front, half on delivery.

## Capabilities and Constraints

- Static site on GitHub Pages (CNAME preispodev.xyz), plain HTML/CSS/JS, no build step.
- Three languages: Russian, Ukrainian, English, all texts in the `I18N` object in index.html; language is picked once per session and switchable in the header.
- Scope of the redesign: the home page only. `/zavod/`, `/bsafe/`, `/varka/`, `/myata/` are separate sample sites and keep their own look.
- Sections that must stay: work samples (Zavod, BSAFE, Varka, Myata with screenshots in `img/`), services and prices table, how the work goes (4 steps), about, FAQ (5 questions), contact with copy-email.

## Brand Commitments

- Name: Arsen Vasiuta / Арсен Васюта; domain preispodev.xyz; email preispodev@gmail.com.
- Voice: direct and plain, a person writing about their own work; no hype, no invented claims.
- Visual identity is NOT a commitment: the user asked for a full redesign of the look.

## Evidence on Hand

- Four case sites in the repo with screenshots: `img/zavod.webp`, `img/bsafe.webp`, `img/varka.webp`, `img/myata.webp`.
- BSAFE is a redesign concept for the live store be-safe.com.ua; Zavod (3D watch store), Varka and Myata are concepts for fictional businesses. Zavod shows third-party watch models and must keep its "not affiliated" note. This must stay stated.
- No client testimonials, no client logos, no metrics. Do not invent them.

## Product Principles

1. The visitor knows within seconds what is offered, what it costs and how to write.
2. Real work is the proof; every claim on the page is true.
3. Prices and terms are open, not hidden behind "contact us".
4. Works well on a phone first.
