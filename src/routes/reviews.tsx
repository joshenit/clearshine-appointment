import { createFileRoute } from "@tanstack/react-router";
import { Star, Quote } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews | Clear & Clean Mobile Detailing" },
      { name: "description", content: "5-star reviews from local drivers who trust Clear & Clean Mobile Detailing." },
      { property: "og:title", content: "Customer Reviews — Clear & Clean Mobile Detailing" },
    ],
  }),
  component: Reviews,
});

// Reviews are handled by external review platforms. We do not list fabricated reviews here.
const REVIEWS: { name: string; rating: number; text: string; vehicle?: string }[] = [];

function Reviews() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
      <div className="max-w-2xl">
        <div className="text-xs tracking-[0.3em] uppercase text-primary">Reviews</div>
        <h1 className="mt-3 text-5xl font-bold">What our <span className="text-gradient">customers say</span></h1>
        <div className="mt-5 text-sm text-muted-foreground">We publish real customer reviews on external platforms like Google and Yelp. Visit our social links or contact us for references.</div>
      </div>

      <div className="mt-12">
        <div className="rounded-2xl border border-border bg-card/40 p-8 text-center">
          <Quote className="mx-auto h-8 w-8 text-primary/30" />
          <div className="mt-4 text-lg font-semibold">Real reviews available on request</div>
          <div className="mt-2 text-sm text-muted-foreground">Contact us or check our Google/Yelp profiles for verified customer feedback.</div>
        </div>
      </div>
    </div>
  );
}
