# CLAUDE.md — Obra website

This repository is the website of **Obra**, an underground party and music-research collective (Brazil). Work language for content is **Brazilian Portuguese**. Code, comments and commit messages may be in English.

Brand voice and editorial rules live in the imported doc below. Read it before writing any user-facing copy.

@docs/obra/01_marca_e_comunicacao.md

## Non-negotiable rules

1. **Never invent or infer facts.** Dates, times, venue/address, lineup, set order, prices, ticket lots, links, entry rules, product availability or specs: if it is not given to you explicitly in this repo or by the user, leave a clearly marked placeholder (e.g. `{{DATA_A_CONFIRMAR}}`) and ask. A countdown ("faltam 16 dias") is not a date.
2. **Keep facts in one place.** Event/edition facts belong in a single data file (e.g. `content/edicoes/*.json` or `.md` frontmatter), never hard-coded across components. Each fact should carry a status: `confirmado`, `provisorio`, `pendente`. Only `confirmado` facts render publicly.
3. **Address disclosure is staged.** A venue name/address may be confirmed internally but not yet authorized for publication. Respect a per-edition `revelar_endereco_em` (or similar) flag.
4. **Separate concept from reality.** Figma proves a layout or concept, not that something was printed, produced or sold. Do not present merch (t-shirts, stickers, etc.) as available unless the user confirms status, price and sales channel.
5. **Historical edition.** *Obra: Alicerce* (15.08.2026, Porto Club) is a past edition. Its data can appear in an archive/memory section, labeled as past. Never reuse its lineup, prices, venue or rules for a new edition.
6. **Decisions go to docs, not just chat.** When the user approves something permanent (site structure, copy rule, naming), record it in `docs/obra/decisoes_site.md` with date and reason.

## Voice (summary — full rules in the imported doc)

- Invite, don't advertise. Music, dancefloor (pista), people and gathering at the center.
- Research as an entry point, never as proof of authority or a barrier.
- Informal but well written; serious but enthusiastic; discreet but expressive; emotional but clear.
- Avoid: imperdível, inesquecível, experiência única, evento do ano, lineup de peso, noite épica, energia surreal, garanta já, artificial urgency, grandiosity, piles of abstract words (energia, conexão, essência, universo).
- Ask: "could this sentence belong to any party?" If yes, make it specific or cut it.

## Capitalization and register on the website

The brand docs define Instagram (lowercase, `obra`, `tu`) and functional/institutional texts (conventional grammar, `Obra`). **The website's register is not yet decided.** Until the user decides, assume:

- functional areas (tickets, FAQ, accessibility, forms, legal, contact): conventional capitalization, `Obra`, clear conditions and next steps;
- editorial/manifesto areas: ask the user whether they want the Instagram register (lowercase + `tu`) or the institutional one.
- `OBRA` (all caps) only as a visual/logo application.
- Always preserve the official spelling of artist names.

Record the decision in `docs/obra/decisoes_site.md`.

## Visual direction (observed, not a formal manual)

Source of truth: Figma file "OBRA — Sistema visual" (https://www.figma.com/design/1AGb6Z75UCsaiBp6z2Xc2Q/OBRA---Sistema-visual?node-id=0-1). Observed direction from the Alicerce campaign: strong black and white, high contrast, textures and halftone/retícula, urban/architectural language, monochrome photography, modular lettering, use of the brand symbol. Validate new visual choices against Figma / the design team rather than improvising a new identity.

## Known sources

- Campaign dashboard (internal, NOT the public institutional site): https://obra-ig-dashboard.pages.dev/
- Historical Alicerce ticket page: https://shotgun.live/pt-br/events/obra-alicerce
- Tickets have been sold via Shotgun; confirm the platform per edition.

## Open questions to ask the user before building content

These were unknown in the brand knowledge base. Do not fill them in yourself:

- official domain and site goal;
- page map;
- current copy and CTAs;
- who updates the site, and how (CMS? markdown in repo?);
- integrations, analytics, cookie/privacy and legal policies;
- relation between event, tickets, archive (acervo) and products;
- next edition: name, date, venue, lineup, tickets.

## Pre-publish checklist for copy

- Invitation or generic ad?
- Does the research open a door or build a wall?
- Are music, people and gathering at the center?
- Any grandiose or empty sentence?
- Register and capitalization right for this page?
- Facts, names and spellings confirmed **and authorized** for publication?
