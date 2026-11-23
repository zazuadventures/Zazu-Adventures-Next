"use client";

import { type FormEvent, useState } from "react";
import { CircleCheck } from "lucide-react";

import { destinations } from "@/data/destinations";

type FormStatus = "idle" | "submitting" | "success" | "error";

function getDateTwoDaysFromToday(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function createInitialForm() {
  return {
    name: "",
    email: "",
    phone: "",
    travelDates: getDateTwoDaysFromToday(),
    travellers: "2",
    destination: "Victoria Falls",
    enquiryType: "",
    message: "",
    website: "",
  };
}

type EnquiryFormValues = ReturnType<typeof createInitialForm>;

function createEnquiryMessage(form: EnquiryFormValues): string {
  const enquiryTypes: Record<string, string> = {
    experience: "Experience or tour",
    "travel-service": "Travel service",
    "custom-itinerary": "Custom itinerary",
    destination: "Destination",
    general: "General question",
  };

  return `Hello Zazu Adventures team,

I would like to make an enquiry about ${form.destination}.

Travel date: ${form.travelDates || "Not provided"}
Number of travellers: ${form.travellers || "Not provided"}
Enquiry type: ${enquiryTypes[form.enquiryType] ?? "Not provided"}
Phone: ${form.phone || "Not provided"}
Additional details: ${form.message || "None provided"}

Thank you.`;
}

export default function EnquiryForm() {
  const [form, setForm] = useState(createInitialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function updateField(field: keyof EnquiryFormValues, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          message: createEnquiryMessage(form),
        }),
      });
      const data: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "Something went wrong.";

        throw new Error(message);
      }

      setStatus("success");
      setForm(createInitialForm());
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We couldn't send your enquiry. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="border border-emerald-600/25 bg-emerald-50 p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CircleCheck
            aria-hidden="true"
            className="mt-1 size-8 shrink-0 text-emerald-600"
            strokeWidth={2}
          />
          <div>
            <p className="text-sm font-semibold text-emerald-700">
              Enquiry received
            </p>
            <h2 className="mt-3 text-2xl font-semibold">
              Thank you for contacting Zazu Adventures.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
              Your enquiry has been sent successfully. We&apos;ll be in touch using
              the contact details you provided.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-7 rounded-full border border-emerald-700/30 bg-white px-6 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {status === "error" && (
        <div
          role="alert"
          className="border border-red-800/30 bg-red-800/5 p-4 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" placeholder="Jane Doe" value={form.name} required onChange={(value) => updateField("name", value)} />
        <Field id="email" label="Email" type="email" placeholder="jane@example.com" value={form.email} required onChange={(value) => updateField("email", value)} />
        <Field id="phone" label="Phone" type="tel" placeholder="+263 77 123 4567" value={form.phone} onChange={(value) => updateField("phone", value)} />
        <Field id="travelDates" label="Travel date" type="date" value={form.travelDates} onChange={(value) => updateField("travelDates", value)} />
        <Field id="travellers" label="Number of travellers" type="number" min="1" placeholder="2" value={form.travellers} onChange={(value) => updateField("travellers", value)} />
        <div className="min-w-0">
          <label htmlFor="destination" className="text-sm font-medium">
            Destination
          </label>
          <select
            id="destination"
            value={form.destination}
            onChange={(event) => updateField("destination", event.target.value)}
            className="mt-2 w-full min-w-0 max-w-full border border-border bg-surface px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {destinations.map((destination) => (
              <option key={destination.id} value={destination.name}>
                {destination.name}, {destination.country}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiryType" className="text-sm font-medium">
          Enquiry type
        </label>
        <select
          id="enquiryType"
          value={form.enquiryType}
          onChange={(event) => updateField("enquiryType", event.target.value)}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">Select enquiry type</option>
          <option value="experience">Experience or tour</option>
          <option value="travel-service">Travel service</option>
          <option value="custom-itinerary">Custom itinerary</option>
          <option value="destination">Destination</option>
          <option value="general">General question</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Additional details
        </label>
        <p id="message-help" className="mt-2 text-xs leading-5 text-muted-foreground">
          Your date, traveller count, destination and enquiry type are added
          automatically when you send the enquiry.
        </p>
        <textarea
          id="message"
          value={form.message}
          rows={5}
          aria-describedby="message-help"
          placeholder="Tell us about your interests or any special requirements."
          onChange={(event) => updateField("message", event.target.value)}
          className="mt-2 w-full resize-y border border-border bg-surface px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          value={form.website}
          tabIndex={-1}
          autoComplete="off"
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {status === "submitting" ? "Sending..." : "Send Enquiry"}
      </button>

      <p className="max-w-2xl text-xs leading-5 text-muted-foreground">
        By submitting this form, you agree that Zazu Adventures may use the
        information provided to respond to your enquiry.
      </p>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  min?: string;
};

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  min,
}: FieldProps) {
  const isDateField = type === "date";

  return (
    <div className={isDateField ? "min-w-0 overflow-hidden" : "min-w-0"}>
      <label htmlFor={id} className="text-sm font-medium">
        {label} {required && <span className="text-red-800">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        min={min}
        data-date-input={isDateField || undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full min-w-0 max-w-full border border-border bg-surface px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  );
}
