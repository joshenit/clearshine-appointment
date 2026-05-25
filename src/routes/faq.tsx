import { createFileRoute, Link } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Clear & Clean Mobile Detailing" },
      { name: "description", content: "Answers to common questions about mobile car detailing — what we bring, how long it takes, pricing, and service area." },
      { property: "og:title", content: "Frequently Asked Questions" },
    ],
  }),
  component: FAQ,
});

const FAQS = [
  { q: "Do I need to provide water or electricity?", a: "Most jobs we bring our own water and power. If we'll need access at your location, we'll confirm ahead of time." },
  { q: "How long does a detail take?", a: "Basic interior or exterior packages take 75–90 minutes. Full details typically take 3 hours. We'll give you an estimate when you book." },
  { q: "Where do you service?", a: "We serve the greater Baltimore area and surrounding neighborhoods. Not sure if you're in range? Just ask — we'll confirm before booking." },
  { q: "How do I pay?", a: "Payment is collected on completion. We accept card, Apple Pay, Cash App, and cash." },
  { q: "What if I need to reschedule?", a: "No problem — just call or text us at least 12 hours before your appointment and we'll move it to a time that works." },
  { q: "Do you do fleet or recurring service?", a: "Yes! Reach out via the contact form for fleet pricing and recurring schedule discounts." },
  { q: "Is your work guaranteed?", a: "Absolutely. If you're not thrilled with the result, we'll come back and make it right at no extra charge." },
];

function FAQ() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 md:py-24">
      <div className="text-xs tracking-[0.3em] uppercase text-primary">FAQ</div>
      <h1 className="mt-3 text-5xl font-bold">Common <span className="text-gradient">questions</span></h1>
      <p className="mt-4 text-muted-foreground">Don't see your question? <Link to="/contact" className="text-primary hover:underline">Get in touch</Link> — we reply fast.</p>

      <Accordion type="single" collapsible className="mt-10 space-y-3">
        {FAQS.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-2xl bg-card/40 px-5">
            <AccordionTrigger className="text-left hover:no-underline hover:text-primary py-4 font-semibold">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-4">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
