import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, Instagram } from "lucide-react";
import { toast } from "sonner";
import { BUSINESS } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Clear & Clean Mobile Detailing" },
      { name: "description", content: "Call, text, or send us a message. Service area covers your local neighborhoods." },
      { property: "og:title", content: "Contact Clear & Clean Mobile Detailing" },
    ],
  }),
  component: Contact,
});

function input(extra = "") {
  return cn(
    "w-full rounded-lg bg-card/40 border border-border px-3.5 py-2.5 text-sm",
    "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition",
    extra
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent! We'll get back to you shortly.");
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 800);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
      <div className="max-w-2xl">
        <div className="text-xs tracking-[0.3em] uppercase text-primary">Contact</div>
        <h1 className="mt-3 text-5xl font-bold">Get in <span className="text-gradient">touch</span></h1>
        <p className="mt-4 text-muted-foreground">Questions, custom requests, or fleet inquiries? We respond fast.</p>
      </div>

      <div className="mt-10 grid lg:grid-cols-[1fr_1.2fr] gap-6">
        <div className="space-y-3">
          <a href={BUSINESS.phoneHref} className="flex items-center gap-4 rounded-2xl border border-border bg-card/40 p-5 hover:border-primary transition group">
            <span className="h-12 w-12 grid place-items-center rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition"><Phone className="h-5 w-5" /></span>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Call</div>
              <div className="font-semibold text-lg">{BUSINESS.phone}</div>
            </div>
          </a>
          <a href={BUSINESS.smsHref} className="flex items-center gap-4 rounded-2xl border border-border bg-card/40 p-5 hover:border-primary transition group">
            <span className="h-12 w-12 grid place-items-center rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition"><MessageSquare className="h-5 w-5" /></span>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Text us</div>
              <div className="font-semibold text-lg">{BUSINESS.phone}</div>
            </div>
          </a>
          <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-border bg-card/40 p-5 hover:border-primary transition group">
            <span className="h-12 w-12 grid place-items-center rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition"><Instagram className="h-5 w-5" /></span>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">DM us</div>
              <div className="font-semibold text-lg">@ClearAndClean</div>
            </div>
          </a>
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <div className="flex items-center gap-3 text-sm font-semibold"><Clock className="h-4 w-4 text-primary" /> Hours</div>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {BUSINESS.hours.map((h) => (
                <li key={h.day} className="flex justify-between"><span>{h.day}</span><span className="text-foreground/80">{h.time}</span></li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <div className="flex items-center gap-3 text-sm font-semibold"><MapPin className="h-4 w-4 text-primary" /> Service area</div>
            <p className="mt-3 text-sm text-muted-foreground">Serving the greater Baltimore area and surrounding neighborhoods. Not sure if we cover your zip? Just ask.</p>
            <div className="mt-4 aspect-video rounded-lg overflow-hidden border border-border">
              <iframe
                title="Service area map"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.4) invert(0.92) hue-rotate(180deg)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-76.711%2C39.197%2C-76.519%2C39.373&layer=mapnik"
              />
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass rounded-2xl p-7">
          <h2 className="text-xl font-semibold flex items-center gap-2"><Mail className="h-5 w-5 text-primary" /> Send a message</h2>
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            <label className="block sm:col-span-1">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Name</span>
              <input className={input()} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
            </label>
            <label className="block">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Phone</span>
              <input className={input()} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={30} />
            </label>
            <label className="block sm:col-span-2">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Email</span>
              <input type="email" className={input()} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} />
            </label>
            <label className="block sm:col-span-2">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">How can we help?</span>
              <textarea className={input("min-h-[120px] resize-y")} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} />
            </label>
          </div>
          <button
            type="submit"
            disabled={sending}
            className="mt-6 btn-shimmer inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold glow-primary disabled:opacity-60"
          >
            {sending ? "Sending..." : <>Send message <Send className="h-4 w-4" /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
