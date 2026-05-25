import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, Check, ChevronRight, Loader2, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { SERVICES, ADDONS, TIME_SLOTS, formatPrice, computeTotal, BUSINESS, formatTimeSlot } from "@/lib/catalog";
import { createBooking, getAvailability } from "@/lib/booking.functions";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  service: z.string().optional(),
  addon: z.string().optional(),
});

export const Route = createFileRoute("/booking")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Book Your Detail | Clear & Clean Mobile Detailing" },
      { name: "description", content: "Book your mobile car detail online — pick a service, add-ons, date and time. We come to you." },
      { property: "og:title", content: "Book Your Mobile Detail" },
      { property: "og:description", content: "Choose your package and we'll bring everything to you." },
    ],
  }),
  component: BookingPage,
});

type Step = 1 | 2 | 3 | 4;

function BookingPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>(1);
  const [serviceIds, setServiceIds] = useState<string[]>(search.service ? [search.service] : []);
  const [addonIds, setAddonIds] = useState<string[]>(search.addon ? [search.addon] : []);
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string>("");
  const [form, setForm] = useState({
    customerName: "", phone: "", email: "", vehicleType: "", address: "", notes: "",
  });
  const [confirmation, setConfirmation] = useState<{ id: string; total: number } | null>(null);

  const dateStr = date ? format(date, "yyyy-MM-dd") : "";

  const availability = useQuery({
    queryKey: ["availability", dateStr],
    queryFn: () => getAvailability({ data: { date: dateStr } }),
    enabled: !!dateStr,
  });

  const total = useMemo(() => computeTotal(serviceIds, addonIds), [serviceIds, addonIds]);

  const toggleService = (id: string) => setServiceIds((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
  const toggleAddon = (id: string) => setAddonIds((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);

  const canNext: Record<Step, boolean> = {
    1: serviceIds.length > 0,
    2: !!date && !!time,
    3: !!form.customerName && !!form.phone && /\S+@\S+\.\S+/.test(form.email) && !!form.vehicleType && !!form.address,
    4: true,
  };

  const submit = useMutation({
    mutationFn: async () => {
      return await createBooking({
        data: {
          ...form,
          serviceIds,
          addonIds,
          scheduledDate: dateStr,
          scheduledTime: time,
        },
      });
    },
    onSuccess: (res) => {
      if (res.ok) {
        setConfirmation({ id: res.bookingId, total: res.totalCents });
        toast.success("Booking confirmed! Check your email for details.");
      } else {
        toast.error(res.error);
      }
    },
    onError: () => toast.error("Something went wrong. Please try again."),
  });

  useEffect(() => {
    // Clear preselect search params after first paint
    if (search.service || search.addon) navigate({ to: "/booking", search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (confirmation) {
    return <Confirmation id={confirmation.id} total={confirmation.total} when={`${dateStr} at ${time ? formatTimeSlot(time) : "—"}`} form={form} />;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 md:py-20">
      <div className="text-xs tracking-[0.3em] uppercase text-primary">Booking</div>
      <h1 className="mt-3 text-4xl sm:text-5xl font-bold">Reserve your detail</h1>
      <p className="mt-3 text-muted-foreground max-w-xl">Choose your services, pick a time, and we'll come to you.</p>

      <Stepper step={step} />

      <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-6">
        <div className="glass rounded-2xl p-6 md:p-8">
          {step === 1 && (
            <ServicesStep
              serviceIds={serviceIds} addonIds={addonIds}
              toggleService={toggleService} toggleAddon={toggleAddon}
            />
          )}
          {step === 2 && (
            <DateStep
              date={date} time={time}
              setDate={(d) => { setDate(d); setTime(""); }}
              setTime={setTime}
              taken={availability.data?.taken ?? []}
              loading={availability.isFetching}
            />
          )}
          {step === 3 && <DetailsStep form={form} setForm={setForm} />}
          {step === 4 && (
            <ReviewStep
              serviceIds={serviceIds} addonIds={addonIds} date={date} time={time}
              form={form} total={total}
              onSubmit={() => submit.mutate()}
              submitting={submit.isPending}
            />
          )}

          {step < 4 && (
            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => (s - 1) as Step)}
                className="text-sm text-muted-foreground hover:text-foreground disabled:opacity-40"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!canNext[step]}
                onClick={() => setStep((s) => (s + 1) as Step)}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold disabled:opacity-40 disabled:cursor-not-allowed glow-primary"
              >
                Continue <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <Summary serviceIds={serviceIds} addonIds={addonIds} date={date} time={time} total={total} />
      </div>
    </div>
  );
}

function Stepper({ step }: { step: Step }) {
  const items = ["Services", "Date & Time", "Your Info", "Review"];
  return (
    <ol className="mt-8 flex flex-wrap gap-2 text-xs">
      {items.map((label, i) => {
        const n = (i + 1) as Step;
        const active = n === step;
        const done = n < step;
        return (
          <li key={label} className={cn(
            "inline-flex items-center gap-2 rounded-full px-3 py-1.5 border",
            active ? "border-primary text-primary bg-primary/10" :
            done ? "border-primary/40 text-primary" : "border-border text-muted-foreground"
          )}>
            <span className={cn(
              "h-5 w-5 rounded-full grid place-items-center text-[10px] font-bold",
              active || done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>{done ? <Check className="h-3 w-3" /> : n}</span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}

function ServicesStep({ serviceIds, addonIds, toggleService, toggleAddon }: {
  serviceIds: string[]; addonIds: string[];
  toggleService: (id: string) => void; toggleAddon: (id: string) => void;
}) {
  return (
    <div>
      <h2 className="text-xl font-semibold">Choose your package</h2>
      <p className="text-sm text-muted-foreground mt-1">Pick one or combine multiple.</p>
      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        {SERVICES.map((s) => {
          const on = serviceIds.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => toggleService(s.id)}
              className={cn(
                "text-left rounded-2xl p-5 border transition-all hover:-translate-y-0.5",
                on ? "border-primary bg-primary/10" : "border-border bg-card/40 hover:border-primary/50"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.duration} min</div>
                </div>
                <div className="text-lg font-bold text-gradient">{formatPrice(s.priceCents)}</div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
              <div className={cn("mt-3 inline-flex items-center gap-1 text-xs", on ? "text-primary" : "text-muted-foreground")}>
                {on ? <><Check className="h-3.5 w-3.5" /> Selected</> : <><Plus className="h-3.5 w-3.5" /> Add</>}
              </div>
            </button>
          );
        })}
      </div>

      <h2 className="mt-10 text-xl font-semibold">Add-ons</h2>
      <p className="text-sm text-muted-foreground mt-1">Customize your detail.</p>
      <div className="mt-5 grid sm:grid-cols-2 gap-2">
        {ADDONS.map((a) => {
          const on = addonIds.includes(a.id);
          return (
            <button
              key={a.id}
              type="button"
              onClick={() => toggleAddon(a.id)}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3 border transition",
                on ? "border-primary bg-primary/10" : "border-border bg-card/40 hover:border-primary/50"
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn("h-5 w-5 rounded-md grid place-items-center border",
                  on ? "bg-primary border-primary text-primary-foreground" : "border-border")}>
                  {on && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="text-sm">{a.name}</span>
              </div>
              <span className="text-sm font-semibold">{formatPrice(a.priceCents)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DateStep({ date, time, setDate, setTime, taken, loading }: {
  date: Date | undefined; time: string;
  setDate: (d: Date | undefined) => void; setTime: (t: string) => void;
  taken: string[]; loading: boolean;
}) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const maxDate = new Date(); maxDate.setDate(maxDate.getDate() + 60);
  return (
    <div>
      <h2 className="text-xl font-semibold">Pick a date & time</h2>
      <p className="text-sm text-muted-foreground mt-1">Available slots update in real time.</p>
      <div className="mt-5 grid md:grid-cols-[auto_1fr] gap-6">
        <div className="rounded-2xl border border-border bg-card/40 p-2 inline-block">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            disabled={(d) => d < today || d > maxDate}
            className={cn("p-3 pointer-events-auto")}
          />
        </div>
        <div>
          <div className="text-sm font-medium mb-3 flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-primary" />
            {date ? format(date, "EEEE, MMMM d") : "Select a date to see times"}
          </div>
          {date && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {TIME_SLOTS.map((t) => {
                const isTaken = taken.includes(t);
                const selected = time === t;
                return (
                  <button
                    key={t}
                    type="button"
                    disabled={isTaken || loading}
                    onClick={() => setTime(t)}
                    className={cn(
                      "rounded-lg px-3 py-3 text-sm font-medium border transition",
                      selected ? "border-primary bg-primary text-primary-foreground" :
                      isTaken ? "border-border bg-muted text-muted-foreground line-through opacity-50 cursor-not-allowed" :
                      "border-border bg-card/40 hover:border-primary hover:text-primary"
                    )}
                    >
                    {formatTimeSlot(t)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">{label}</span>
      {children}
    </label>
  );
}

function input(extra = "") {
  return cn(
    "w-full rounded-lg bg-card/40 border border-border px-3.5 py-2.5 text-sm",
    "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition",
    extra
  );
}

function DetailsStep({ form, setForm }: {
  form: { customerName: string; phone: string; email: string; vehicleType: string; address: string; notes: string };
  setForm: (f: typeof form) => void;
}) {
  const set = (k: keyof typeof form, v: string) => setForm({ ...form, [k]: v });
  return (
    <div>
      <h2 className="text-xl font-semibold">Your details</h2>
      <p className="text-sm text-muted-foreground mt-1">So we know where to go and how to reach you.</p>
      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        <Field label="Full name"><input className={input()} value={form.customerName} onChange={(e) => set("customerName", e.target.value)} maxLength={100} /></Field>
        <Field label="Phone"><input className={input()} value={form.phone} onChange={(e) => set("phone", e.target.value)} maxLength={30} type="tel" /></Field>
        <Field label="Email"><input className={input()} value={form.email} onChange={(e) => set("email", e.target.value)} maxLength={255} type="email" /></Field>
        <Field label="Vehicle (year, make, model)"><input className={input()} value={form.vehicleType} onChange={(e) => set("vehicleType", e.target.value)} maxLength={100} placeholder="2022 Honda Civic" /></Field>
        <div className="sm:col-span-2"><Field label="Service address">
          <input className={input()} value={form.address} onChange={(e) => set("address", e.target.value)} maxLength={300} placeholder="Street, City, ZIP" />
        </Field></div>
        <div className="sm:col-span-2"><Field label="Notes / special requests (optional)">
          <textarea className={input("min-h-[90px] resize-y")} value={form.notes} onChange={(e) => set("notes", e.target.value)} maxLength={1000} />
        </Field></div>
      </div>
    </div>
  );
}

function ReviewStep({ serviceIds, addonIds, date, time, form, total, onSubmit, submitting }: {
  serviceIds: string[]; addonIds: string[]; date: Date | undefined; time: string;
  form: { customerName: string; phone: string; email: string; vehicleType: string; address: string; notes: string };
  total: number; onSubmit: () => void; submitting: boolean;
}) {
  const services = SERVICES.filter((s) => serviceIds.includes(s.id));
  const addons = ADDONS.filter((a) => addonIds.includes(a.id));
  return (
    <div>
      <h2 className="text-xl font-semibold">Review & confirm</h2>
      <p className="text-sm text-muted-foreground mt-1">Double-check everything below before booking.</p>
      <div className="mt-5 grid sm:grid-cols-2 gap-4 text-sm">
        <div className="rounded-xl border border-border bg-card/40 p-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">When</div>
          <div className="mt-1 font-semibold">{date ? format(date, "EEEE, MMMM d, yyyy") : "—"}</div>
          <div className="text-muted-foreground">{time ? formatTimeSlot(time) : "—"}</div>
        </div>
        <div className="rounded-xl border border-border bg-card/40 p-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Where</div>
          <div className="mt-1 font-semibold">{form.address || "—"}</div>
          <div className="text-muted-foreground">{form.vehicleType}</div>
        </div>
        <div className="rounded-xl border border-border bg-card/40 p-4 sm:col-span-2">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Customer</div>
          <div className="mt-1 font-semibold">{form.customerName}</div>
          <div className="text-muted-foreground">{form.email} · {form.phone}</div>
          {form.notes && <div className="mt-2 text-xs text-muted-foreground">"{form.notes}"</div>}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-border bg-card/40 p-4">
        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Order</div>
        <ul className="divide-y divide-border text-sm">
          {services.map((s) => (
            <li key={s.id} className="flex justify-between py-2"><span>{s.name}</span><span className="font-semibold">{formatPrice(s.priceCents)}</span></li>
          ))}
          {addons.map((a) => (
            <li key={a.id} className="flex justify-between py-2 text-muted-foreground"><span>+ {a.name}</span><span>{formatPrice(a.priceCents)}</span></li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between text-base font-bold">
          <span>Estimated total</span><span className="text-gradient">{formatPrice(total)}</span>
        </div>
        <div className="mt-1 text-xs text-muted-foreground">Final price may vary based on vehicle condition. Payment collected on completion.</div>
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={submitting}
        className="mt-6 btn-shimmer w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-4 font-bold glow-primary disabled:opacity-60"
      >
        {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Confirming...</> : <>Confirm Booking <Sparkles className="h-4 w-4" /></>}
      </button>
      <div className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Secure booking. No charge until service is complete.
      </div>
    </div>
  );
}

function Summary({ serviceIds, addonIds, date, time, total }: {
  serviceIds: string[]; addonIds: string[]; date: Date | undefined; time: string; total: number;
}) {
  const services = SERVICES.filter((s) => serviceIds.includes(s.id));
  const addons = ADDONS.filter((a) => addonIds.includes(a.id));
  return (
    <aside className="lg:sticky lg:top-24 self-start glass rounded-2xl p-6">
      <div className="text-xs uppercase tracking-wider text-primary">Your Booking</div>
      {services.length === 0 && addons.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">Pick services to build your detail.</p>
      ) : (
        <ul className="mt-3 space-y-2 text-sm">
          {services.map((s) => (
            <li key={s.id} className="flex justify-between"><span>{s.name}</span><span className="font-semibold">{formatPrice(s.priceCents)}</span></li>
          ))}
          {addons.map((a) => (
            <li key={a.id} className="flex justify-between text-muted-foreground"><span>+ {a.name}</span><span>{formatPrice(a.priceCents)}</span></li>
          ))}
        </ul>
      )}
      <div className="mt-4 border-t border-border pt-4 flex justify-between text-base font-bold">
        <span>Total</span><span className="text-gradient">{formatPrice(total)}</span>
      </div>
      {date && time && (
        <div className="mt-4 text-xs text-muted-foreground">
          <CalendarIcon className="h-3.5 w-3.5 inline mr-1 text-primary" />
          {format(date, "EEE, MMM d")} · {formatTimeSlot(time)}
        </div>
      )}
      <div className="mt-4 text-xs text-muted-foreground">Questions? Call {BUSINESS.phone}.</div>
    </aside>
  );
}

function Confirmation({ id, total, when, form }: { id: string; total: number; when: string; form: { customerName: string; email: string } }) {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
      <div className="mx-auto h-20 w-20 grid place-items-center rounded-full bg-primary/20 text-primary glow-primary">
        <Check className="h-10 w-10" />
      </div>
      <h1 className="mt-6 text-4xl font-bold">You're booked, {form.customerName.split(" ")[0]}!</h1>
      <p className="mt-3 text-muted-foreground">We'll see you on <span className="text-foreground font-semibold">{when}</span>.</p>
      <div className="mt-8 glass rounded-2xl p-6 text-left">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">Confirmation</div>
        <div className="mt-1 font-mono text-sm break-all">{id}</div>
        <div className="mt-4 flex justify-between text-sm"><span>Estimated total</span><span className="font-bold text-gradient">{formatPrice(total)}</span></div>
        <div className="mt-2 text-xs text-muted-foreground">A confirmation has been sent to {form.email}. We'll text you before arrival.</div>
      </div>
      <a href={BUSINESS.phoneHref} className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm hover:border-primary hover:text-primary transition">
        Need to change something? Call {BUSINESS.phone}
      </a>
    </div>
  );
}
