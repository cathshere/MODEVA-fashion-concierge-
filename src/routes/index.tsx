import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mic } from "lucide-react";
import { useState } from "react";

import editors from "@/assets/editors.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import partnerships from "@/assets/partnerships.jpg.asset.json";
import photoDesk from "@/assets/photo-desk.jpg.asset.json";
import stylists from "@/assets/stylists.jpg.asset.json";

const title = "MODEVA — The voice concierge for a fashion media house";
const description =
  "Say who you would like to meet. MODEVA books your meeting with editors, stylists, the photo desk and partnerships.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  {
    number: "01",
    name: "Speak",
    text: "Tell MODEVA who you would like to see and when, in your own words.",
  },
  {
    number: "02",
    name: "Confirm",
    text: "Hear the time, the person and the room read back to you before anything is set.",
  },
  {
    number: "03",
    name: "Booked",
    text: "Your meeting appears in the house calendar, ready for the day.",
  },
];

const teams = [
  {
    name: "Editors",
    text: "Pitches, features and cover stories.",
    image: editors.url,
    alt: "An editor reviewing printed magazine layouts at a white desk",
  },
  {
    name: "Stylists",
    text: "Fittings, wardrobe pulls and trend boards.",
    image: stylists.url,
    alt: "A stylist arranging colourful garments on a clothing rail",
  },
  {
    name: "Photo Desk",
    text: "Shoots, portfolios and locations.",
    image: photoDesk.url,
    alt: "A photographer holding a camera in a studio",
  },
  {
    name: "Partnerships",
    text: "Collaborations, events and sponsorships.",
    image: partnerships.url,
    alt: "A partnerships director shaking hands across a marble table",
  },
];

function Index() {
  const [listening, setListening] = useState(false);

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col justify-center animate-in fade-in duration-1000 lg:col-span-6">
          <p className="eyebrow text-primary">Issue 01 — The voice concierge</p>
          <h1 className="mt-8 text-5xl leading-[1.02] sm:text-7xl xl:text-8xl">
            Meetings, arranged in a single <em className="text-primary">sentence.</em>
          </h1>
          <p className="mt-8 max-w-md text-lg font-light text-muted-foreground">
            MODEVA is the voice at the front desk of the house. Say who you would like to meet, and
            it finds the time.
          </p>

          <div className="mt-12 flex items-center gap-6">
            <span className="relative inline-flex shrink-0">
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-voice-ring rounded-full bg-saffron"
              />
              <button
                type="button"
                aria-pressed={listening}
                aria-label="Talk to MODEVA"
                onClick={() => setListening((value) => !value)}
                className="relative flex size-20 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalt"
              >
                <Mic className="size-7" strokeWidth={1.5} />
              </button>
            </span>
            <div className="min-w-0">
              <p className="font-serif text-2xl">Talk to MODEVA</p>
              <p className="mt-1 text-sm font-light text-muted-foreground" aria-live="polite">
                {listening
                  ? "Voice booking is arriving soon. For now, book from the calendar."
                  : "Press and say, “Book me with the stylists on Thursday.”"}
              </p>
            </div>
          </div>

          <Link
            to="/calendar"
            className="eyebrow mt-12 inline-flex items-center gap-3 self-start border-b border-cobalt pb-2 text-cobalt transition-colors hover:border-primary hover:text-primary"
          >
            Open the calendar <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </div>

        <figure className="relative animate-in fade-in duration-1000 lg:col-span-5 lg:col-start-8 lg:self-center">
          <img
            src={hero.url}
            alt="A model in a fuchsia suit holding a saffron silk scarf against a cobalt backdrop"
            width={1152}
            height={1440}
            fetchPriority="high"
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="eyebrow absolute bottom-0 left-0 bg-saffron px-4 py-3 text-saffron-foreground">
            The house, in colour
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <p className="eyebrow text-muted-foreground">How it works</p>
          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
            {steps.map((step) => (
              <div key={step.number} className="md:px-10 md:first:pl-0 md:last:pr-0">
                <p className="font-serif text-6xl italic text-primary">{step.number}</p>
                <h2 className="mt-6 text-3xl">{step.name}</h2>
                <p className="mt-3 max-w-xs font-light text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow text-muted-foreground">Who you can meet</p>
            <h2 className="mt-6 text-4xl sm:text-6xl">
              Four desks, <em className="text-cobalt">one voice.</em>
            </h2>
          </div>
          <p className="max-w-sm font-light text-muted-foreground md:justify-self-end">
            Every team in the house keeps its diary with MODEVA, so one request reaches the right
            person.
          </p>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {teams.map((team, index) => (
            <article key={team.name}>
              <img
                src={team.image}
                alt={team.alt}
                width={1104}
                height={1472}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <p className="eyebrow mt-5 text-primary">No. {index + 1}</p>
              <h3 className="mt-2 text-2xl">{team.name}</h3>
              <p className="mt-1 text-sm font-light text-muted-foreground">{team.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 py-20 sm:px-8 md:flex-row md:items-end md:justify-between md:py-28">
          <h2 className="max-w-2xl text-4xl leading-tight sm:text-6xl">
            See what the house has <em>on this week.</em>
          </h2>
          <Link
            to="/calendar"
            className="eyebrow shrink-0 bg-background px-8 py-4 text-foreground transition-colors hover:bg-saffron"
          >
            Open the calendar
          </Link>
        </div>
      </section>
    </>
  );
}
