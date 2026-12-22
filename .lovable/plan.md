# MODEVA — Voice Concierge for a Fashion Media House

A short plan for the first version: a home page and a calendar page, styled like a fashion magazine.

## Look and feel

- Generous white space, thin hairline rules, editorial grid like a magazine spread.
- Large high-contrast serif headings (Playfair Display style), small uppercase sans-serif labels with wide letter spacing for captions and menus.
- Colours:
  - Ivory white background, ink black text
  - Fuchsia pink as the signature accent (buttons, highlights, today's date)
  - Electric cobalt blue as the second accent (links, booked slots)
  - A touch of saffron yellow for small details (tags, the voice indicator)
- Full-bleed editorial fashion photography, generated for the project, no placeholders.
- Subtle motion: slow fade-ins and a gentle pulsing ring around the voice button.

## Home page

1. Top bar: MODEVA wordmark, links to Home and Calendar, "Book a meeting" button.
2. Opening spread: oversized serif headline, one-line description, a large "Talk to MODEVA" voice button, editorial image beside it.
3. How it works: three numbered steps — Speak, Confirm, Booked.
4. Who you can meet: editors, stylists, photo desk, partnerships, shown as magazine-style cards.
5. Closing band in fuchsia with a call to open the calendar.
6. Footer with contact details and small print.

## Calendar page

1. Month view with a serif month title and previous / next arrows.
2. Days with meetings show a coloured dot; today is ringed in fuchsia.
3. Selecting a day opens a side panel listing that day's meetings (time, person, team, topic).
4. "Book a meeting" opens a short form: name, team to meet, date, time, topic.
5. Week view toggle for a closer look at time slots.
6. Works on phones: the month becomes a compact grid with the day list below it.

## Build order

1. Set up the web app and the shared style (fonts, colours, spacing).
2. Home page with generated imagery.
3. Calendar page with sample meetings.
4. Check both pages on desktop and phone sizes.

## Not in this first version

- The live voice conversation itself: the voice button is a visual entry point for now.
- Saving meetings permanently and sign-in: sample meetings are shown until these are added.

## Technical details

- New web app (TanStack Start) with two routes: `/` and `/calendar`.
- Design tokens for colour and type defined once in the global stylesheet and reused across both pages.
- Shared layout with header and footer; calendar built from a date grid component with month and week modes.
- Meeting data held in a typed sample list, shaped so it can later move to a Lovable Cloud table without changing the pages.

## Optional ideas

- Real voice booking with a live AI voice agent.
- Lovable Cloud to store meetings, with sign-in for staff.
- Email confirmations for booked meetings.
