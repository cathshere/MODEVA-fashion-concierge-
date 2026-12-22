import { ClientOnly, createFileRoute } from "@tanstack/react-router";

import { CalendarBoard } from "@/components/calendar-board";

const title = "Calendar — MODEVA";
const description =
  "See the house calendar and book a meeting with MODEVA's editors, stylists, photo desk or partnerships team.";

export const Route = createFileRoute("/calendar")({
  validateSearch: (search: Record<string, unknown>): { view?: "week"; book?: true } => ({
    ...(search["view"] === "week" ? { view: "week" as const } : {}),
    ...(search["book"] === true ? { book: true as const } : {}),
  }),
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
  component: CalendarPage,
});

function CalendarPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const view = search.view ?? "month";
  const booking = search.book === true;

  const go = (next: { view: "month" | "week"; booking: boolean }) =>
    navigate({
      to: ".",
      search: {
        ...(next.view === "week" ? { view: "week" as const } : {}),
        ...(next.booking ? { book: true as const } : {}),
      },
      replace: true,
      resetScroll: false,
    });

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-20">
      <p className="eyebrow text-primary">The house diary</p>
      {/* The calendar depends on today's date in the visitor's own time zone. */}
      <ClientOnly
        fallback={<h1 className="mt-6 text-5xl sm:text-7xl">Calendar</h1>}
      >
        <CalendarBoard
          view={view}
          booking={booking}
          onViewChange={(nextView) => go({ view: nextView, booking })}
          onBookingChange={(open) => go({ view, booking: open })}
        />
      </ClientOnly>
    </div>
  );
}
