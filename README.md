# 🧳 Zip It!

A packing checklist that scales quantities by trip length and trip type. No build step — plain HTML/CSS/JavaScript hosted on GitHub Pages, with data kept in the browser's local storage (no account, no sign-in, no server).

## Live app

**<https://tamar-sofer-geri.github.io/zipit/>**

On your phone, open the link and use your browser's **Add to Home Screen** to install it like an app.

## How it works

- **Trips** — set an optional **start date** and trip length, pick one or more **destinations** (tick Israel, Hawaii, New Orleans, or "+ New…" to add one — a trip can visit several; once two or more are ticked, a "Days in each destination" section lets you split the overall trip length between them with a stepper per stop, shows each stop's dates, and lets you reorder the stops with ↑), and check off whichever **trip types** apply (City, Hot, Fancy, and so on — any combination). An item shows up if at least one of its tags matches any of the destinations *or* any checked trip type, at the quantity or per-day/per-week rate you set for it in Base List (on a multi-destination trip, a per-day item that's needed only because of the places it's tagged for scales by the days spent in those places). Untagged items stay hidden — add them ad hoc with the "+ Add" button in the "not needed for this trip" row. Check items off as you pack, or nudge any quantity up/down by hand. Drag the ⠿ handle on the right of any item to reorder it within its category — this reorders the shared Base List too, so the new order sticks for every future trip. "+ New trip" starts a fresh working trip. A trip-only "Extra items" card at the bottom lets you add one-off things (a dress for a wedding, say) that live only in this trip, without cluttering the shared Base List — tap an extra item's name to edit or delete it, drag its ⠿ handle to reorder it, or tap "−" at a quantity of 1 to remove it outright. Long-press a category name to collapse it, then tap it to expand. Check off the very last item and confetti drops with a "You did it! Have a great trip!" send-off.
- **Base List** — every item, grouped by category. Tap one to edit its Category, Destination tags, Trip type tags, Mode (**fixed** quantity, **per day** rate, or **per week** rate — e.g. 1/week rounds up to 2 for a 10-day trip), Qty/rate, and Notes. Each tag group has its own "Select all" — useful for things you always need (passport, toothbrush) regardless of destination or trip type. "Delete item" asks you to confirm first. Long-press a category name to collapse it, then tap it to expand.
- **Saved Trips** — save the current start date + trip length + destination + checked trip types + checked-off items + quantity tweaks + extra items as a named trip, so you can plan two trips at once without one overwriting the other. Trips with a start date are listed soonest-first; trips without one sort to the bottom, most-recently-edited first. Tap anywhere on a saved trip's card to load it and jump to Trips; the ✎ and ✕ in the corner rename or delete it without loading. Once a trip is named ("Save trip…" the first time, or loaded from Saved Trips), every change to it autosaves — a "✓ Autosaved" note next to its name confirms this, and there's no separate save step to remember. "Save as new…" forks the current state into a second, independently-autosaving trip.

Everything you edit saves automatically to that device's local storage. "Reset for new trip" on the Trips tab clears checked-off items and manual quantity tweaks without touching your base list or saved trips; "Reset base list to defaults" on the Base List tab restores the original seeded items (your saved trips and their tags are untouched).

### Weather & packing tips

Once a trip has both a start date and a destination (with several destinations, each one gets its own forecast for just the days you've set for it), a "🌦️ Weather & packing tips" popup opens automatically (and stays reachable afterward via a button right under Trip type) — a real forecast if the trip starts within about two weeks, or typical conditions for those dates based on the last few years if it's further out. Alongside the temperature range, rain chance, and wind, it surfaces a couple of plain-language tips (an umbrella for a rainy outlook, a warm jacket for cold lows, and so on), each with a one-tap "+ Add" to drop it straight into that trip's Extra items. Weather lookups use [Open-Meteo](https://open-meteo.com) — free, no account or API key, matching the rest of the app. Israel, Hawaii, and New Orleans use fixed coordinates for a representative city (Open-Meteo's place search doesn't index "Hawaii" as the US state, so a live lookup was landing on an unrelated village in Guatemala); a destination you add yourself geocodes live, biased toward the best-known place with that name.

### Shared sync

Tap **🔗 Connect shared list** in the header to sync everything — base list, tags, trips, checked-off items — with anyone else who connects, live. The first person to connect uploads their current list as the shared starting point; anyone who connects after that gets a confirmation that connecting will replace what's on their device with the shared list, since it's a one-way switch from "my own copy" to "the shared one." Once connected, a device shows **🔗 Synced** and every change pushes and pulls automatically in the background. Demo mode (`?demo=1`) never touches shared sync, even if the real app is connected on the same device.

### Demo mode

Add `?demo=1` to the URL — **<https://tamar-sofer-geri.github.io/zipit/?demo=1>** — for a shareable, pre-populated sandbox: two example saved plans ("Israel Trip," "Hawaii Trip"), most items already tagged, a couple of items already checked off. It runs on its own local-storage key, completely separate from the real app, so nothing done there ever touches real data (and vice versa). A "Reset demo" button restores it to that starting point at any time.

## Deploying changes

Any push to `main` is served directly by GitHub Pages — just edit `index.html` / `app.js` / `styles.css` and push. Bump the `?v=` query strings in `index.html` (and in `manifest.webmanifest`'s icon entries, if icons change) so phones and browsers pick up the new files instead of a cached copy.
