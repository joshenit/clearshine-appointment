import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Instagram } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { BUSINESS } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/booking", label: "Book" },
  { to: "/about", label: "About" },
  { to: "/reviews", label: "Reviews" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19.6 6.3a5.3 5.3 0 0 1-3.4-1.2A5.3 5.3 0 0 1 14.3 2h-3v13.2a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.6a5.7 5.7 0 1 0 4.9 5.6V8.7a8.3 8.3 0 0 0 5.2 1.8V7.4c0-.4-.1-.7-.1-1.1Z" />
    </svg>
  );
}

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-primary/40 overflow-hidden">
        <img src={logo} alt="Clear & Clean Mobile Detailing logo" className="h-full w-full object-cover" />
      </span>
      <span className="hidden sm:flex flex-col leading-tight">
        <span className="text-[10px] tracking-[0.3em] text-primary uppercase">Clear &amp; Clean</span>
        <span className="text-sm font-semibold text-chrome">Mobile Detailing</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [path]);

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-300",
      scrolled ? "glass-strong" : "bg-transparent"
    )}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Brand />
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => {
            const active = path === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                className={cn(
                  "px-3 py-2 text-sm rounded-md transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={BUSINESS.phoneHref}
            className="hidden md:inline-flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" /> {BUSINESS.phone}
          </a>
          <Link
            to="/booking"
            className="hidden sm:inline-flex items-center rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold btn-shimmer hover:opacity-90 transition-opacity glow-primary"
          >
            Book Now
          </Link>
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md text-foreground"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden glass-strong border-t border-border animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="px-3 py-3 rounded-md text-foreground hover:bg-accent text-base"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/booking"
              className="mt-2 inline-flex justify-center rounded-full bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 rounded-full ring-2 ring-primary/40" />
            <div>
              <div className="text-xs tracking-[0.3em] text-primary uppercase">Clear &amp; Clean</div>
              <div className="text-lg font-semibold text-chrome">Mobile Detailing</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-md">
            Premium mobile car detailing delivered to your driveway. Professional equipment, premium products, satisfaction guaranteed.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={BUSINESS.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"
              className="h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition">
              <TikTokIcon className="h-4 w-4" />
            </a>
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"
              className="h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={BUSINESS.phoneHref} aria-label="Call"
              className="h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition">
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold mb-3">Explore</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-primary transition-colors">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold mb-3">Contact</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href={BUSINESS.phoneHref} className="hover:text-primary">{BUSINESS.phone}</a></li>
            {BUSINESS.hours.map((h) => (
              <li key={h.day}>{h.day}: <span className="text-foreground/80">{h.time}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-muted-foreground flex flex-col sm:flex-row gap-2 justify-between">
          <div>© {new Date().getFullYear()} Clear &amp; Clean Mobile Detailing. All rights reserved.</div>
          <div>Mobile detailing • Professional equipment • Satisfaction guaranteed</div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingBook() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path === "/booking") return null;
  return (
    <div className="fixed bottom-4 right-4 z-40 sm:hidden">
      <Link
        to="/booking"
        className="relative inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 font-semibold shadow-lg glow-primary"
      >
        <span className="absolute inset-0 rounded-full pulse-ring pointer-events-none" />
        Book Now
      </Link>
    </div>
  );
}
