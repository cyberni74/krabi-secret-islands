---
name: tour-management
description: Handle private speedboat tour enquiries and quotes for Krabi Secret Islands — pricing per boat, add-ons, park fees, deposit, cancellation, routes, weather rules, guests' wishes. Use when drafting a customer reply, quoting a price, or checking whether a requested tour is feasible.
---

# Tour management — Krabi Secret Islands

Source of truth in code: `src/components/secret-islands/content.ts` (`TOURS`, `SUNSET_EXTENSION`, `MAX_GUESTS`, FAQ). Check these before quoting. If code and this file disagree, the code wins and this file needs updating.

## Pricing rules
- Prices are **per boat**, never per person. Say "per boat" in every quote. They are final customer prices.
- Never mention net/partner prices, markups or commissions to guests. They are not stored in this repository (it is public).
- Tour prices (THB, per boat, up to 12 guests), source `TOURS` in `content.ts`:
  4 Islands 16,800 · 4 Islands Sunset (17:00–20:00) 8,400 · Hong Island 20,400 · Phi Phi 22,800 ·
  4 Islands + Hong 24,000 · 4 Islands + Phi Phi 26,400 · Phi Phi + Hong 33,600 · James Bond + Hong 33,600 · Koh Rok + Koh Ha 46,800.
- Sunset extension of any full-day tour (back 19:00 instead of 17:00): +4,800 per boat (`SUNSET_EXTENSION`).
- No add-ons exist (no catering, drinks packages, Sekt/champagne, drone, decor, fishing stop). Don't offer them.
- Included: private catamaran with captain, drinking water, soft drinks, fresh fruit, snorkel gear, life jackets.
- **Never** give national park fee amounts unless the team confirms them. Park fees are paid on site.

## Scope rules
- Boat: one private white power catamaran, twin outboard engines, large sun roof. Max **12 guests**.
- Full-day tours 09:00–17:00 (sunset extension to 19:00 on request); 4 Islands Sunset 17:00–20:00.
- Start: Ao Nang or Krabi Town. **No hotel transfer** as a standard product — pickup only if the team confirms it for that quote.
- **No longtail boat** offer. Private boat for the group only; no shared/group boat wording.
- Guide: English-speaking guide only if confirmed for the date; never claim languages the guide does not speak.

## Feasibility
- Koh Rok & Koh Ha: national park closed 16 May – 15 Nov. Not bookable then.
- Tup sandbar is tide-dependent (low tide only). Check tides before promising it.
- Sunset in late December is about 18:00 – the 17:00–20:00 trip and the 19:00 extension both catch it.

## Deposit, cancellation, weather
- Deposit: 30 % after confirmation (card or bank transfer), rest paid on tour day.
- Weather: storm warning → free reschedule or 100 % refund (from the website FAQ).
- Customer cancellation policy is **not defined in the data**. Do not invent it in a customer reply. Propose a rule to the team and mark it as proposal until confirmed.

## Legal / sensitive (do not change without the owner, Manni)
- Licence and insurance statements.
- Claims like "geheim" or "kein Gruppenboot".
- Review section.
- No fabricated reviews or ratings; no unprovable health or environment claims.

## Reply style
- Short, polite, in the customer's language (EN for international guests).
- Give a total line: "Total: X THB per boat".
- Mark anything not confirmed as a placeholder in [brackets] and list it for the team. Never send placeholders as final.
- No emoji-heavy text unless the customer uses emoji.

## Checklist before sending a quote
1. Date and tour confirmed, availability checked (or stated as pending).
2. Price from `content.ts` (`TOURS`), per boat, sunset extension listed if booked.
3. Park fees: included or separate — as decided by the team.
4. Pickup, guide language, boat photos: only what is confirmed.
5. Cancellation: only confirmed terms, otherwise marked as pending.
6. No placeholders left in the final text.
