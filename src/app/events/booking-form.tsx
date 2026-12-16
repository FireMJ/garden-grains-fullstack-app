"use client";

import { useState, type FormEvent, type ReactNode } from "react";

import { siteConfig } from "@/site/config";

const inputClass = "mt-2 min-h-12 w-full rounded-xl border border-[#24201a]/20 bg-white px-4 py-3 text-sm text-[#24201a] outline-none transition placeholder:text-[#24201a]/40 focus:border-[#6f7531] focus:ring-2 focus:ring-[#6f7531]/20";
const labelClass = "block text-xs font-medium uppercase tracking-[0.12em] text-[#24201a]/70";
const sectionClass = "rounded-2xl border border-[#24201a]/10 bg-white p-5 sm:p-7";

function Section({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <fieldset className={sectionClass}>
      <legend className="sr-only">{title}</legend>
      <div className="mb-6 flex items-center gap-3">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#6f7531]/10 text-xs text-[#6f7531]">{number}</span>
        <h2 className="font-display text-3xl uppercase leading-none sm:text-4xl">{title}</h2>
      </div>
      {children}
    </fieldset>
  );
}

function Check({ name, value, children }: { name: string; value: string; children: ReactNode }) {
  return (
    <label className="flex min-h-11 items-start gap-3 rounded-lg px-2 py-2 text-sm leading-relaxed text-[#24201a]/80 transition hover:bg-[#f5f4ef]">
      <input className="mt-1 size-4 accent-[#6f7531]" type="checkbox" name={name} value={value} />
      <span>{children}</span>
    </label>
  );
}

function Field({ label, name, type = "text", required = false, min, children, placeholder }: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  min?: number;
  children?: ReactNode;
  placeholder?: string;
}) {
  return (
    <label className={labelClass}>
      {label}{required ? " *" : ""}
      {children ? (
        <select className={inputClass} name={name} required={required} defaultValue="">
          <option value="" disabled>Select an option</option>
          {children}
        </select>
      ) : (
        <input className={inputClass} type={type} name={name} required={required} min={min} placeholder={placeholder} />
      )}
    </label>
  );
}

function checkedValues(data: FormData, name: string) {
  return data.getAll(name).map(String).join(", ") || "None selected";
}

function value(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim() || "Not provided";
}

export function EventBookingForm() {
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [guestCount, setGuestCount] = useState(20);

  function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const guests = Number(data.get("guestCount"));
    const venueHire = guests >= 30 ? `${value(data, "venueHireHours")} hours requested (R1,000/hour)` : "Not required for this guest count";
    const lines = [
      "Garden & Grains Events & Catering Enquiry",
      "",
      `Contact: ${value(data, "contactName")}`,
      `Terms acknowledged by: ${value(data, "acknowledgementName")}`,
      `Company / organisation: ${value(data, "company")}`,
      `Phone: ${value(data, "phone")}`,
      `Email: ${value(data, "email")}`,
      `Event type: ${value(data, "eventType")}`,
      `Date: ${value(data, "eventDate")}`,
      `Start and estimated end: ${value(data, "startTime")} to ${value(data, "endTime")}`,
      `Guests: ${guests}`,
      `Venue preference: ${value(data, "venue")}`,
      `Venue address: ${value(data, "venueAddress")}`,
      `Catering package: ${value(data, "package")}`,
      `Three-course main: ${value(data, "mainCourse")}`,
      `Salads / dressing / starch / dessert: ${value(data, "menuChoices")}`,
      `Premium additions: ${checkedValues(data, "premiumAdditions")}`,
      `Additional protein: ${value(data, "additionalProtein")}; portions: ${value(data, "additionalProteinPortions")}`,
      `Fresh juices: ${checkedValues(data, "juices")}`,
      `Other beverages: ${checkedValues(data, "beverages")}; details: ${value(data, "beverageDetails")}`,
      `Dietary requirements and allergies: ${value(data, "dietaryRequirements")}`,
      `Dining style: ${value(data, "diningStyle")}`,
      `Table setting: ${value(data, "tableSetting")}`,
      `Decor: ${value(data, "decor")}`,
      `Event timeline / special requests: ${value(data, "timelineAndRequests")}`,
      `Venue hire: ${venueHire}`,
      "",
      "I have read the payment and booking terms shown on the form and would like a quote. Please confirm availability and next steps.",
    ];
    setWhatsAppUrl(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`);
  }

  return (
    <form onSubmit={prepareEnquiry} onChange={() => setWhatsAppUrl("")} className="space-y-5">
      <div className="rounded-xl border-l-4 border-[#a25028] bg-[#a25028]/5 px-4 py-4 text-sm leading-relaxed text-[#24201a]/80">
        Bookings through this enquiry form are for <strong className="text-[#24201a]">20 guests or more</strong>. We will confirm details and availability before a booking is secured.
      </div>

      <Section number="01" title="Your event">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Client / host name" name="contactName" required />
          <Field label="Company / organisation" name="company" />
          <Field label="Contact number" name="phone" type="tel" required />
          <Field label="Email address" name="email" type="email" required />
          <Field label="Event date" name="eventDate" type="date" required />
          <Field label="Event type" name="eventType" required>
            <option>Baby shower</option><option>Corporate function</option><option>Birthday celebration</option><option>Private dinner</option><option>Anniversary</option><option>Gala / fundraiser</option><option>Other</option>
          </Field>
          <Field label="Start time" name="startTime" type="time" required />
          <Field label="Estimated end time" name="endTime" type="time" required />
          <label className={labelClass}>
            Number of guests *
            <input className={inputClass} type="number" name="guestCount" min={20} max={500} required value={guestCount} onChange={(event) => setGuestCount(Number(event.target.value))} />
            <span className="mt-2 block text-[11px] font-normal normal-case tracking-normal text-[#24201a]/55">A R10,000 minimum spend applies to bookings of 20 guests or more, before the service charge.</span>
          </label>
          <Field label="Venue preference" name="venue" required>
            <option>Garden & Grains — Constantia Uitsig</option><option>External venue</option><option>I have my own venue</option>
          </Field>
          <div className="sm:col-span-2"><Field label="Venue address (if external)" name="venueAddress" placeholder="Venue name, street, suburb, city" /></div>
        </div>
        {guestCount >= 30 ? (
          <div className="mt-6 rounded-xl bg-[#fef5b3]/65 p-4 text-sm leading-relaxed text-[#24201a]/80">
            <p><strong className="text-[#24201a]">30+ guests:</strong> the attached booking terms require exclusive venue hire at R1,000 per hour. Tell us how many hours you need; we will confirm venue arrangements with your quote.</p>
            <label className={`${labelClass} mt-4 max-w-xs`}>
              Venue hire hours requested *
              <input className={inputClass} type="number" min={1} max={24} name="venueHireHours" required />
            </label>
          </div>
        ) : null}
      </Section>

      <Section number="02" title="Choose your catering">
        <div className="mb-6 rounded-xl bg-[#f5f4ef] p-4 text-xs leading-relaxed text-[#24201a]/70">
          <p><strong className="text-[#24201a]">Harvest Table includes:</strong> charcuterie boards, slow-cooked beef roast, grilled chicken fillets, chicken spinach penne pasta or chicken stir-fry, two seasonal salads with dressing, couscous / brown rice / quinoa, brownies with ice cream, and seasonal fresh juices.</p>
          <p className="mt-2"><strong className="text-[#24201a]">Three-Course Set Menu includes:</strong> a charcuterie board starter, a selected main with two seasonal salads, your choice of starch, and dessert with ice cream.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <label className="flex cursor-pointer gap-3 rounded-xl border border-[#24201a]/15 p-4 transition has-[:checked]:border-[#6f7531] has-[:checked]:bg-[#6f7531]/5">
            <input className="mt-1 size-4 accent-[#6f7531]" type="radio" name="package" value="Harvest Table — R525 per person" required />
            <span><strong className="block text-sm">Harvest Table</strong><span className="mt-1 block text-xs text-[#24201a]/60">R525 per person · communal dining</span></span>
          </label>
          <label className="flex cursor-pointer gap-3 rounded-xl border border-[#24201a]/15 p-4 transition has-[:checked]:border-[#6f7531] has-[:checked]:bg-[#6f7531]/5">
            <input className="mt-1 size-4 accent-[#6f7531]" type="radio" name="package" value="Three-Course Set Menu — R690 per person" />
            <span><strong className="block text-sm">Three-Course Set Menu</strong><span className="mt-1 block text-xs text-[#24201a]/60">R690 per person · plated dining</span></span>
          </label>
          <label className="flex cursor-pointer gap-3 rounded-xl border border-[#24201a]/15 p-4 transition has-[:checked]:border-[#6f7531] has-[:checked]:bg-[#6f7531]/5">
            <input className="mt-1 size-4 accent-[#6f7531]" type="radio" name="package" value="Custom catering — quote requested" />
            <span><strong className="block text-sm">Custom catering</strong><span className="mt-1 block text-xs text-[#24201a]/60">Tell us what you have in mind</span></span>
          </label>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field label="Three-course main (if selected)" name="mainCourse">
            <option>Grilled chicken fillets</option><option>Slow-cooked roast beef</option><option>Basilico pasta</option><option>Garlic beef pasta</option><option>Vegetable stir-fry</option><option>Other / discuss with the team</option>
          </Field>
          <label className={labelClass}>
            Salad, dressing, starch and dessert preferences
            <textarea className={`${inputClass} min-h-28 resize-y`} name="menuChoices" placeholder="Salads, dressing, couscous / brown rice / quinoa, brownies / milk tart / sticky toffee pudding / cheesecake" />
          </label>
        </div>
        <div className="mt-6">
          <p className={labelClass}>Premium additions</p>
          <div className="mt-2 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
            <Check name="premiumAdditions" value="Karoo leg of lamb (+R95 per person)">Karoo leg of lamb (+R95 per person)</Check>
            <Check name="premiumAdditions" value="Norwegian salmon (+R110 per person)">Norwegian salmon (+R110 per person)</Check>
            <Check name="premiumAdditions" value="Extra seasonal salad or side (+R45 per person)">Extra seasonal salad or side (+R45 per person)</Check>
          </div>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field label="Additional protein preference" name="additionalProtein"><option>Yes</option><option>No</option></Field>
            <Field label="Number of additional portions" name="additionalProteinPortions" type="number" min={0} />
          </div>
        </div>
      </Section>

      <Section number="03" title="Beverages & dietary needs">
        <p className={labelClass}>Freshly squeezed juices</p>
        <div className="mt-2 grid gap-1 sm:grid-cols-3"><Check name="juices" value="Lemonade">Lemonade</Check><Check name="juices" value="Orange juice">Orange juice</Check><Check name="juices" value="Fruit punch">Fruit punch</Check></div>
        <p className={`${labelClass} mt-5`}>Other beverage requirements</p>
        <div className="mt-2 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          <Check name="beverages" value="Coffee and tea">Coffee &amp; tea</Check><Check name="beverages" value="Soft drinks">Soft drinks</Check><Check name="beverages" value="Welcome drinks">Welcome drinks</Check><Check name="beverages" value="Wine service">Wine service</Check><Check name="beverages" value="Bar service">Bar service</Check><Check name="beverages" value="Other">Other</Check>
        </div>
        <label className={`${labelClass} mt-4 block`}>Beverage details<textarea className={`${inputClass} min-h-20 resize-y`} name="beverageDetails" /></label>
        <label className={`${labelClass} mt-6 block`}>
          Dietary requirements &amp; allergies
          <textarea className={`${inputClass} min-h-28 resize-y`} name="dietaryRequirements" placeholder="For example: vegetarian, vegan, gluten-free, dairy-free, and any specific allergies. Include guest counts if known." />
        </label>
      </Section>

      <Section number="04" title="Style & timeline">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Dining style" name="diningStyle"><option>Relaxed & casual</option><option>Elegant & formal</option><option>Plated dinner</option><option>Buffet</option><option>Cocktail</option><option>To be discussed</option></Field>
          <Field label="Table setting" name="tableSetting"><option>Long tables</option><option>Mixed seating</option><option>Cocktail tables</option><option>To be discussed</option></Field>
          <Field label="Decor arrangement" name="decor"><option>Client supplied</option><option>Garden & Grains</option><option>External decor company</option><option>To be discussed</option></Field>
          <label className={labelClass}>Event timeline &amp; special requests<textarea className={`${inputClass} min-h-32 resize-y`} name="timelineAndRequests" placeholder="Arrival, welcome drinks, starter, main course, dessert, event finish, decor or service requests" /></label>
        </div>
      </Section>

      <Section number="05" title="Payment & booking terms">
        <div className="space-y-3 text-sm leading-relaxed text-[#24201a]/75">
          <p>These terms are from the supplied booking form. We will confirm the final quotation with you before the booking is secured.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>A R2,500 commitment fee is non-refundable and credited in full to the final invoice.</li>
            <li>A R7,500 minimum-spend balance is payable before the function date. Together with the commitment fee, this meets the R10,000 minimum spend.</li>
            <li>The R10,000 minimum spend applies to bookings of 20 guests or more, before the 10% service charge. It is calculated on catering, beverages, venue hire, and enhancements. If selections are below the minimum, the account is closed at R10,000 without refund or credit.</li>
            <li>Any spend above R10,000 is settled on the day. A 10% service charge applies to bookings of 6 guests or more.</li>
            <li>For 30+ guests, exclusive venue hire is required at R1,000 per hour. Venue arrangements will be confirmed in the quotation.</li>
            <li>Final guest numbers are due at least 7 days before the event. If attendance exceeds the confirmed number, additional guests are charged at the applicable per-person rate.</li>
            <li>Seasonal availability applies. Any cancellations are subject to the cancellation policy supplied with your final quotation.</li>
          </ul>
        </div>
        <label className="mt-6 flex items-start gap-3 rounded-xl bg-[#f5f4ef] p-4 text-sm leading-relaxed">
          <input type="checkbox" name="termsAcknowledged" value="yes" required className="mt-1 size-4 accent-[#6f7531]" />
          <span>I have read and understood the payment and booking terms above. I understand that this is an enquiry only and my date is not reserved until Garden &amp; Grains confirms availability and the booking process. *</span>
        </label>
        <label className="mt-4 block">
          <span className={labelClass}>Type your name as acknowledgement *</span>
          <input className={inputClass} type="text" name="acknowledgementName" required autoComplete="name" />
        </label>
      </Section>

      <div className="rounded-2xl bg-[#24201a] p-5 text-[#fef5b3] sm:p-7">
        <p className="font-display text-3xl uppercase">Ready to plan?</p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#fef5b3]/70">Prepare your enquiry in WhatsApp. You can review the message before sending it to our team.</p>
        <button type="submit" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-[#fef5b3] px-6 text-sm font-medium text-[#24201a] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fef5b3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#24201a]">
          Prepare WhatsApp enquiry
        </button>
        {whatsAppUrl ? (
          <a href={whatsAppUrl} target="_blank" rel="noreferrer" className="ml-3 mt-5 inline-flex min-h-12 items-center justify-center rounded-full border border-[#fef5b3]/60 px-6 text-sm font-medium text-[#fef5b3] transition hover:bg-[#fef5b3] hover:text-[#24201a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fef5b3]">
            Review &amp; send in WhatsApp
          </a>
        ) : null}
        <p className="mt-4 text-xs leading-relaxed text-[#fef5b3]/55">Your details stay in this browser until you choose to open WhatsApp. The enquiry is sent only when you send the prepared message.</p>
      </div>
    </form>
  );
}
