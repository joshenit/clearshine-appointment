import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Truck, Wrench, ShieldCheck, Star, Quote, Check, Phone, Instagram } from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";
import interiorImg from "@/assets/interior.jpg";
import washImg from "@/assets/wash.jpg";
import wheelImg from "@/assets/wheel.jpg";
import logo from "@/assets/logo.jpg";
import { BUSINESS, SERVICES, formatPrice } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clear & Clean Mobile Detailing | Premium Mobile Car Detailing" },
      { name: "description", content: "Premium mobile car detailing brought to your driveway. Interior, exterior and full detail packages. Book online in minutes." },
      { property: "og:title", content: "Premium Mobile Car Detailing — Brought To You" },
      { property: "og:description", content: "Professional interior & exterior detailing delivered to your driveway." },
    ],
  }),
  component: Home,
});

const HIGHLIGHTS = [
  { icon: Truck, title: "Mobile Service", desc: "We come to your driveway, office, or anywhere you park." },
  { icon: Wrench, title: "Pro Equipment", desc: "Hot water extractors, polishers, and premium products." },
  { icon: Sparkles, title: "Affordable Packages", desc: "Transparent pricing with no hidden fees." },
  { icon: ShieldCheck, title: "Satisfaction Guaranteed", desc: "If it's not right, we make it right. Every time." },
];

const WHY = [
  { title: "Detail-Obsessed", desc: "We work every panel, seam, and stitch — not just the surface." },
  { title: "Premium Products", desc: "Pro-grade soaps, waxes, sealants and interior conditioners." },
  { title: "Fully Insured", desc: "Peace of mind on every job — your vehicle is in safe hands." },
  { title: "On-Time, Every Time", desc: "Live booking with confirmed time slots — no waiting around." },
  { title: "Eco-Conscious", desc: "Water-smart wash methods and biodegradable products." },
  { title: "Locally Owned", desc: "Friendly, neighborhood service. Real people who care." },
];

const STEPS = [
  { n: "01", title: "Book online", desc: "Choose your package, add-ons, and pick a time that works." },
  { n: "02", title: "We arrive ready", desc: "We bring water, power, and pro equipment to your location." },
  { n: "03", title: "Drive away gleaming", desc: "Inspect with us, then enjoy that fresh-detail feeling." },
];

// Reviews are hosted on external platforms. We avoid listing fabricated samples here.
const REVIEWS: { name: string; rating: number; text: string }[] = [];

function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex gap-0.5 text-primary">
      {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
    </div>
  );
}

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCar} alt="" className="h-full w-full object-cover opacity-70" width={1920} height={1280} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
          <div className="absolute inset-0 bg-grid opacity-30" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-24 lg:py-32 w-full">
          <div className="max-w-3xl reveal">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs tracking-wider uppercase text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Mobile detailing — we come to you
            </div>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] text-chrome">
              Premium Mobile Car Detailing<br />
              <span className="text-gradient">Brought To You</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Professional interior and exterior detailing services delivered right to your driveway.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/booking" className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 font-semibold glow-primary hover:opacity-90 transition">
                Book Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 backdrop-blur px-6 py-3.5 font-semibold hover:border-primary hover:text-primary transition">
                View Services
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <Stars />
              <div className="text-sm text-muted-foreground">5-star rated by local drivers</div>
            </div>
          </div>
        </div>
        <div className="absolute right-6 bottom-6 hidden lg:block animate-float">
          <img src={logo} alt="" className="h-28 w-28 rounded-full ring-2 ring-primary/40 shadow-2xl" />
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 -mt-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {HIGHLIGHTS.map((h) => (
            <div key={h.title} className="glass rounded-2xl p-5">
              <h.icon className="h-6 w-6 text-primary" />
              <div className="mt-3 font-semibold">{h.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">{h.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
        <div className="max-w-2xl">
          <div className="text-xs tracking-[0.3em] uppercase text-primary">Why Choose Us</div>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">Detailing done <span className="text-gradient">the right way.</span></h2>
          <p className="mt-4 text-muted-foreground">We obsess over the details so your car looks, feels, and smells brand new — without you leaving home.</p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY.map((w) => (
            <div key={w.title} className="group rounded-2xl border border-border bg-card/40 backdrop-blur-sm p-6 hover:border-primary/50 hover:-translate-y-1 transition-all">
              <Check className="h-5 w-5 text-primary" />
              <div className="mt-3 font-semibold text-lg">{w.title}</div>
              <div className="mt-1 text-sm text-muted-foreground">{w.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES PEEK */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary">Packages</div>
            <h2 className="mt-3 text-4xl font-bold">Pick your detail</h2>
          </div>
          <Link to="/services" className="text-sm text-primary hover:underline">See all services & add-ons →</Link>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {SERVICES.map((s) => (
            <Link to="/booking" key={s.id} className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 hover:border-primary transition-all hover:-translate-y-1">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-primary/10 to-transparent" />
              <div className="relative">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.duration} min</div>
                <h3 className="mt-2 text-xl font-semibold">{s.name}</h3>
                <div className="mt-1 text-3xl font-bold text-gradient">Starting at {formatPrice(s.priceCents)}</div>
                <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {s.includes.slice(0, 4).map((i) => (
                    <li key={i} className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {i}</li>
                  ))}
                </ul>
                <div className="mt-6 inline-flex items-center gap-1 text-primary font-semibold">Book this <ArrowRight className="h-4 w-4" /></div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="grid lg:grid-cols-3 gap-6">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl glass p-8">
              <div className="text-6xl font-bold text-gradient">{s.n}</div>
              <div className="mt-2 text-xl font-semibold">{s.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BEFORE / AFTER GALLERY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="max-w-2xl">
          <div className="text-xs tracking-[0.3em] uppercase text-primary">Gallery</div>
          <h2 className="mt-3 text-4xl font-bold">The transformation</h2>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {[
            { src: washImg, label: "Exterior wash" },
            { src: interiorImg, label: "Interior reset" },
            { src: wheelImg, label: "Wheels & tires" },
          ].map((g) => (
            <div key={g.label} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
              <img src={g.src} alt={g.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-sm font-semibold">{g.label}</span>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">After</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary">Reviews</div>
            <h2 className="mt-3 text-4xl font-bold">Loved by local drivers</h2>
          </div>
          <Link to="/reviews" className="text-sm text-primary hover:underline">Read all reviews →</Link>
        </div>
        <div className="mt-8">
          <div className="rounded-2xl border border-border bg-card/40 p-6 text-center">
            <div className="text-sm text-muted-foreground">Verified customer reviews are available on our Google and Yelp profiles.</div>
            <div className="mt-3"><Link to="/reviews" className="text-sm text-primary hover:underline">Read more →</Link></div>
          </div>
        </div>
      </section>

      {/* SOCIAL */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="rounded-3xl border border-border glass p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary">@ClearAndClean</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Watch the magic happen</h2>
            <p className="mt-3 text-muted-foreground">Behind-the-scenes details, transformations, and tips on TikTok and Instagram.</p>
            <div className="mt-5 flex gap-3">
              <a href={BUSINESS.tiktok} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 hover:border-primary hover:text-primary transition">
                <Sparkles className="h-4 w-4" /> TikTok
              </a>
              <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 hover:border-primary hover:text-primary transition">
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[washImg, wheelImg, interiorImg, heroCar, wheelImg, washImg].map((src, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-xl border border-border">
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-primary/40">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="relative p-8 md:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Ready for that fresh-detail feeling?</h2>
              <p className="mt-2 text-muted-foreground">Book online in under 60 seconds. We handle the rest.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/booking" className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 font-semibold glow-primary">
                Book Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-6 py-3.5 font-semibold hover:border-primary hover:text-primary transition">
                <Phone className="h-4 w-4" /> {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
