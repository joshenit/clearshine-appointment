import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Plus, ArrowRight } from "lucide-react";
import { SERVICES, ADDONS, formatPrice } from "@/lib/catalog";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Pricing | Clear & Clean Mobile Detailing" },
      { name: "description", content: "Interior, exterior and full detail packages. Add-ons like pet hair removal, seat shampoo, clay bar treatment and more." },
      { property: "og:title", content: "Services & Pricing — Clear & Clean Mobile Detailing" },
      { property: "og:description", content: "Premium mobile car detailing packages with transparent pricing." },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
      <div className="max-w-2xl">
        <div className="text-xs tracking-[0.3em] uppercase text-primary">Services & Pricing</div>
        <h1 className="mt-3 text-5xl font-bold">Premium packages, <span className="text-gradient">transparent pricing</span></h1>
        <p className="mt-4 text-muted-foreground">Choose a package, add what you need, and we'll bring everything to you.</p>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-4">
        {SERVICES.map((s, idx) => (
          <div
            key={s.id}
            className={`group relative overflow-hidden rounded-2xl border p-7 transition-all hover:-translate-y-1 ${
              idx === 2 ? "border-primary/60 bg-gradient-to-br from-primary/15 to-transparent" : "border-border bg-card/60"
            }`}
          >
            {idx === 2 && (
              <div className="absolute top-4 right-4 text-[10px] uppercase tracking-widest bg-primary text-primary-foreground rounded-full px-2 py-1 font-bold">
                Most popular
              </div>
            )}
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.duration} min · Mobile</div>
            <h2 className="mt-2 text-2xl font-bold">{s.name}</h2>
            <div className="mt-2 text-4xl font-extrabold text-chrome">
              {formatPrice(s.priceCents)}
              <span className="text-sm font-medium text-muted-foreground ml-1">starting</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {s.includes.map((i) => (
                <li key={i} className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {i}</li>
              ))}
            </ul>
            <Link
              to="/booking"
              search={{ service: s.id }}
              className="mt-7 btn-shimmer inline-flex items-center justify-center gap-2 w-full rounded-full bg-primary text-primary-foreground px-5 py-3 font-semibold hover:opacity-90 transition"
            >
              Book this <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>

      {/* ADD-ONS */}
      <div className="mt-24">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary">Add-Ons</div>
            <h2 className="mt-3 text-4xl font-bold">Customize your detail</h2>
          </div>
          <Link to="/booking" className="text-sm text-primary hover:underline">Add to a booking →</Link>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ADDONS.map((a) => (
            <Link
              key={a.id}
              to="/booking"
              search={{ addon: a.id }}
              className="group flex items-center justify-between rounded-2xl border border-border bg-card/60 p-5 hover:border-primary hover:-translate-y-0.5 transition-all"
            >
              <div>
                <div className="font-semibold">{a.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">Add to any package</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gradient">{formatPrice(a.priceCents)}</span>
                <span className="h-9 w-9 grid place-items-center rounded-full border border-border group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                  <Plus className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
