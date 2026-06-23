"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { sectors } from "@/data/sectors";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="Company" name="company" autoComplete="organization" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        <SelectField label="Service required" name="service" options={services.map((service) => service.shortTitle)} />
        <SelectField label="Sector" name="sector" options={sectors.map((sector) => sector.name)} />
        <Field label="Estimated volume" name="volume" autoComplete="off" placeholder="e.g. 100,000 parts annually…" />
        <SelectField label="Preferred contact method" name="contactMethod" options={["Email", "Phone"]} />
      </div>
      <label className="grid gap-2 text-sm font-bold" htmlFor="projectDetails">
        Project details <span className="text-mmg-red">*</span>
        <textarea id="projectDetails" name="projectDetails" required rows={6} autoComplete="off" className="border border-mmg-steel bg-white px-4 py-3 font-normal focus:border-mmg-red" placeholder="e.g. component, process, material, timescale and production requirement…" />
      </label>
      <button className="button-primary justify-self-start" type="submit">Send enquiry</button>
      {sent && (
        <div role="status" className="flex items-start gap-3 border border-green-700 bg-green-50 p-4 text-sm text-green-900">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
          <span>This concept form is working in frontend preview mode. Backend email delivery must be connected before launch.</span>
        </div>
      )}
    </form>
  );
}

function Field({ label, name, type = "text", required = false, placeholder, autoComplete }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string; autoComplete: string }) {
  return (
    <label className="grid gap-2 text-sm font-bold" htmlFor={name}>
      {label}{required && <span className="sr-only"> required</span>}
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} spellCheck={type === "email" ? false : undefined} className="min-h-12 border border-mmg-steel bg-white px-4 font-normal focus:border-mmg-red" />
    </label>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="grid gap-2 text-sm font-bold" htmlFor={name}>
      {label}
      <select id={name} name={name} autoComplete="off" className="min-h-12 border border-mmg-steel bg-white px-4 font-normal text-mmg-charcoal focus:border-mmg-red">
        <option value="">Select an option</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
