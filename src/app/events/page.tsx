import type { Metadata } from "next";

import { EventBookingForm } from "./booking-form";

export const metadata: Metadata = {
  title: "Events & Catering",
  description: "Plan a memorable Garden & Grains event. Share your date, guest numbers, menu preferences, and venue requirements for a tailored quote.",
};

export default function EventsPage() {
  return (
    <>
      <section className="bg-[#24201a] px-5 pb-12 pt-36 text-[#fef5b3] md:px-9 md:pb-16">
        <div className="mx-auto max-w-[1500px]">
          <p className="mb-5 text-xs uppercase tracking-[0.18em] text-[#fef5b3]/65">Gather well · Celebrate beautifully</p>
          <h1 className="max-w-5xl font-display text-[clamp(4rem,10vw,10rem)] uppercase leading-[0.82]">Events &amp; Catering</h1>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[#fef5b3]/75 md:text-base">
            Tell us what you are celebrating. Share a few details and we will follow up on availability, menu choices, and a tailored quotation.
          </p>
        </div>
      </section>
      <section className="bg-[#f5f4ef] px-5 py-12 text-[#24201a] md:px-9 md:py-16">
        <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <EventBookingForm />
          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-[#6f7531] p-6 text-[#fef5b3]">
              <p className="font-display text-3xl uppercase">Booking at a glance</p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#fef5b3]/90">
                <li><strong className="font-semibold">20+ guests:</strong> R10,000 minimum spend, before the service charge.</li>
                <li><strong className="font-semibold">Secure your date:</strong> R2,500 commitment fee, credited to your invoice.</li>
                <li><strong className="font-semibold">Before the event:</strong> R7,500 minimum-spend balance payable.</li>
                <li><strong className="font-semibold">30+ guests:</strong> exclusive venue hire is required at R1,000 per hour. We will confirm venue arrangements in your quote.</li>
                <li><strong className="font-semibold">6+ guests:</strong> a 10% service charge applies.</li>
              </ul>
            </div>
            <p className="px-1 text-xs leading-relaxed text-[#24201a]/65">
              This form starts an enquiry; it does not reserve a date. We will confirm availability and your final quotation with you. Final guest numbers are due at least 7 days before the event. Seasonal availability applies.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
