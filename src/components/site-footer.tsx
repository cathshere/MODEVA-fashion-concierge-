export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl tracking-[0.22em]">MODEVA</p>
          <p className="mt-3 max-w-xs text-sm font-light text-muted-foreground">
            The voice concierge for the house. Say who you would like to meet, and consider it
            arranged.
          </p>
        </div>
        <div>
          <p className="eyebrow text-muted-foreground">Front desk</p>
          <p className="mt-3 text-sm font-light">concierge@modeva.example</p>
          <p className="text-sm font-light">Monday to Friday, 9:00 – 18:00</p>
        </div>
        <div className="md:text-right">
          <p className="eyebrow text-muted-foreground">Small print</p>
          <p className="mt-3 text-sm font-light text-muted-foreground">
            © {new Date().getFullYear()} MODEVA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
