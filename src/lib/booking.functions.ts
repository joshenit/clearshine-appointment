import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { SERVICES, ADDONS, TIME_SLOTS, computeTotal } from "./catalog";

const BookingInput = z.object({
  customerName: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(255),
  vehicleType: z.string().trim().min(2).max(100),
  address: z.string().trim().min(5).max(300),
  notes: z.string().trim().max(1000).optional().default(""),
  serviceIds: z.array(z.string().min(1).max(50)).min(1).max(5),
  addonIds: z.array(z.string().min(1).max(50)).max(10).default([]),
  scheduledDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  scheduledTime: z.string().regex(/^\d{2}:\d{2}$/),
});

export const getAvailability = createServerFn({ method: "POST" })
  .inputValidator((data: { date: string }) => z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }).parse(data))
  .handler(async ({ data }) => {
    const { data: rows, error } = await supabaseAdmin
      .from("bookings")
      .select("scheduled_time")
      .eq("scheduled_date", data.date)
      .neq("status", "cancelled");

    if (error) {
      console.error("Availability error", error);
      return { taken: [] as string[], slots: TIME_SLOTS };
    }
    const taken = (rows ?? []).map((r) => r.scheduled_time);
    return { taken, slots: TIME_SLOTS };
  });

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => BookingInput.parse(data))
  .handler(async ({ data }) => {
    // Validate IDs against catalog
    const validServices = data.serviceIds.filter((id) => SERVICES.some((s) => s.id === id));
    const validAddons = data.addonIds.filter((id) => ADDONS.some((a) => a.id === id));
    if (validServices.length === 0) {
      return { ok: false as const, error: "Please choose at least one service." };
    }
    if (!TIME_SLOTS.includes(data.scheduledTime)) {
      return { ok: false as const, error: "Invalid time slot." };
    }

    // Prevent past dates
    const todayStr = new Date().toISOString().slice(0, 10);
    if (data.scheduledDate < todayStr) {
      return { ok: false as const, error: "Please choose a future date." };
    }

    const totalCents = computeTotal(validServices, validAddons);

    const { data: row, error } = await supabaseAdmin
      .from("bookings")
      .insert({
        customer_name: data.customerName,
        phone: data.phone,
        email: data.email,
        vehicle_type: data.vehicleType,
        address: data.address,
        notes: data.notes || null,
        service_ids: validServices,
        addon_ids: validAddons,
        total_cents: totalCents,
        scheduled_date: data.scheduledDate,
        scheduled_time: data.scheduledTime,
        status: "pending",
      })
      .select("id")
      .single();

    if (error) {
      // Unique constraint violation = slot taken
      if (error.code === "23505") {
        return { ok: false as const, error: "Sorry, that slot was just booked. Please choose another time." };
      }
      console.error("Booking insert error", error);
      return { ok: false as const, error: "Something went wrong. Please try again or call us." };
    }

    // Try to send a notification email to the business. This is best-effort and
    // should not block or fail the booking if email delivery fails.
    (async () => {
      try {
        const apiKey = process?.env?.SENDGRID_API_KEY || (globalThis as any).SENDGRID_API_KEY;
        if (!apiKey) return;
        const to = "clearandclean.mobile@gmail.com";
        const from = "no-reply@clearandclean.com";
        const subject = `New booking: ${data.customerName} — ${data.scheduledDate} ${data.scheduledTime}`;
        const bodyLines = [
          `Name: ${data.customerName}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Vehicle: ${data.vehicleType}`,
          `Address: ${data.address}`,
          `When: ${data.scheduledDate} ${data.scheduledTime}`,
          `Services: ${data.serviceIds.join(", ")}`,
          `Add-ons: ${data.addonIds.join(", ")}`,
          `Notes: ${data.notes || "(none)"}`,
          `Total (cents): ${totalCents}`,
          `Booking ID: ${row.id}`,
        ];

        await fetch("https://api.sendgrid.com/v3/mail/send", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            personalizations: [
              { to: [{ email: to }] },
            ],
            from: { email: from, name: "Clear & Clean" },
            subject,
            content: [{ type: "text/plain", value: bodyLines.join("\n") }],
          }),
        });
      } catch (e) {
        console.error("Booking notification email failed", e);
      }
    })();

    return { ok: true as const, bookingId: row.id, totalCents };
  });
