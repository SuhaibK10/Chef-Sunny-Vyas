"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const TYPES = ["Brand collaboration", "Media / interview", "Event or appearance", "Something else"];

/** v1 has no backend for forms: this writes a ready email in the visitor's mail app. */
export default function CollabForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const type = String(f.get("type"));
        const subject = `${type}: ${f.get("company") || f.get("name")}`;
        const body = [
          `Hi Sunnyy team,`,
          ``,
          String(f.get("message")),
          ``,
          `Name: ${f.get("name")}`,
          `Brand / company: ${f.get("company") || "-"}`,
          `Email: ${f.get("email")}`,
          `Phone: ${f.get("phone") || "-"}`,
          `Enquiry type: ${type}`,
        ].join("\n");
        window.location.href = `mailto:${SITE.collabEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      {[
        { id: "name", label: "Your name", type: "text", required: true, auto: "name" },
        { id: "company", label: "Brand or company", type: "text", required: false, auto: "organization" },
        { id: "email", label: "Work email", type: "email", required: true, auto: "email" },
        { id: "phone", label: "Phone (optional)", type: "tel", required: false, auto: "tel" },
      ].map((fld) => (
        <label key={fld.id} className="flex flex-col gap-1.5 text-sm font-bold">
          {fld.label}
          <input
            id={`collab-${fld.id}`}
            name={fld.id}
            type={fld.type}
            required={fld.required}
            autoComplete={fld.auto}
            className="rounded border-[1.5px] border-ink/50 bg-paper-3 px-4 py-3 text-base font-normal focus:border-ink focus:shadow-hard-sm focus:outline-none"
          />
        </label>
      ))}
      <label className="flex flex-col gap-1.5 text-sm font-bold sm:col-span-2">
        What is it about?
        <select id="collab-type" name="type" className="rounded border-[1.5px] border-ink/50 bg-paper-3 px-4 py-3 text-base font-normal">
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-bold sm:col-span-2">
        Tell us a little
        <textarea
          id="collab-message"
          name="message"
          required
          rows={5}
          placeholder="The product, the idea, timelines and budget range if you have one."
          className="rounded border-[1.5px] border-ink/50 bg-paper-3 px-4 py-3 text-base font-normal focus:border-ink focus:shadow-hard-sm focus:outline-none"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-ink px-7">
          Write the email
        </button>
        <p className="text-sm text-ink-soft" aria-live="polite">
          {sent ? (
            <>
              Your email app should open with the message ready. If it didn&apos;t, write to <b>{SITE.collabEmail}</b>.
            </>
          ) : (
            <>Opens your email app, addressed to {SITE.collabEmail}.</>
          )}
        </p>
      </div>
    </form>
  );
}
