import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Heart, Users, Sparkles } from "lucide-react";
import washImg from "@/assets/wash.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Clear & Clean Mobile Detailing" },
      { name: "description", content: "Local, fully mobile car detailing focused on convenience, professionalism, and obsessive attention to detail." },
      { property: "og:title", content: "About Clear & Clean Mobile Detailing" },
      { property: "og:description", content: "Local, mobile, and obsessed with the details." },
    ],
  }),
  component: About,
});

const STATS = [
  { n: "Experienced team", label: "Professional detailers" },
  { n: "Licensed & insured", label: "Peace of mind" },
  { n: "Satisfaction guaranteed", label: "We make it right" },
];

function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-xs tracking-[0.3em] uppercase text-primary">About Us</div>
          <h1 className="mt-3 text-5xl font-bold">Premium detailing, <span className="text-gradient">on your schedule.</span></h1>
          <p className="mt-5 text-muted-foreground text-lg">
            Clear &amp; Clean Mobile Detailing was built on a simple idea: a great detail shouldn't require you to drop your car off, wait around, or rearrange your day. We bring the entire shop to you — water, power, premium products, and pro-grade equipment.
          </p>
          <p className="mt-4 text-muted-foreground">
            Every job gets the same obsessive attention. We work every panel, every seam, every stitch. We don't cut corners. And we don't leave until you're thrilled with the result.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-2xl glass p-5 text-center">
                <div className="text-3xl font-extrabold text-gradient">{s.n}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
          <img src={washImg} alt="Detailer washing a car at a customer's driveway" className="h-full w-full object-cover" loading="lazy" width={1280} height={960} />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
      </div>

      <div className="mt-24 grid md:grid-cols-3 gap-4">
        {[
          { icon: Heart, title: "We care", desc: "Your car is treated like it's our own." },
          { icon: Award, title: "Quality products", desc: "Only premium soaps, waxes, and sealants." },
          { icon: Users, title: "Real humans", desc: "Friendly, communicative, on time." },
        ].map((v) => (
          <div key={v.title} className="rounded-2xl border border-border bg-card/40 p-7">
            <v.icon className="h-6 w-6 text-primary" />
            <div className="mt-3 text-xl font-semibold">{v.title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{v.desc}</div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-3xl glass p-10 text-center">
        <Sparkles className="h-8 w-8 text-primary mx-auto" />
        <h2 className="mt-3 text-3xl font-bold">Ready to experience the difference?</h2>
        <Link to="/booking" className="mt-6 btn-shimmer inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold glow-primary">
          Book your detail
        </Link>
      </div>
    </div>
  );
}
