import { Link } from "@tanstack/react-router";

const navLink =
  "eyebrow py-2 text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 px-5 py-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="min-w-0 font-serif text-2xl tracking-[0.22em] sm:text-3xl">
          MODEVA
        </Link>
        <nav
          aria-label="Main"
          className="order-3 col-span-2 flex justify-center gap-10 md:order-none md:col-span-1"
        >
          <Link to="/" activeOptions={{ exact: true }} className={navLink}>
            Home
          </Link>
          <Link to="/calendar" className={navLink}>
            Calendar
          </Link>
        </nav>
        <div className="flex justify-end">
          <Link
            to="/calendar"
            search={{ book: true }}
            className="eyebrow shrink-0 bg-primary px-5 py-3 text-primary-foreground transition-colors hover:bg-foreground"
          >
            Book a meeting
          </Link>
        </div>
      </div>
    </header>
  );
}
