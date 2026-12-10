"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  Loader2,
} from "lucide-react";

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [prevInitialSubject, setPrevInitialSubject] = useState(initialSubject);
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  if (initialSubject !== prevInitialSubject) {
    setPrevInitialSubject(initialSubject);
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (phone.trim().length < 6) {
      nextErrors.phone = "Enter a valid phone number.";
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = "Please specify a subject.";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please include project details (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const clientErrors = validate();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          companyName,
          subject,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Unable to submit enquiry.");
        return;
      }
      setReferenceId(data.referenceId);
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setServerError(
        "Network error while submitting your enquiry. Please try again or reach us via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-gray-400 focus:outline-none focus:ring-2";

  return (
    <div className="rounded-2xl border border-[#E2EBE2] bg-white p-6 sm:p-8 shadow-sm">
      <h2 className="font-heading text-2xl font-bold text-[#14532D]">
        Send Us an Enquiry
      </h2>
      <p className="mt-1.5 text-sm text-[#4B5563]">
        Share your project scope, crop or landscape type, and preferred products
        so our team can respond promptly.
      </p>

      {referenceId && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-xl border border-[#22A447]/30 bg-[#F5F8F5] p-4 text-sm text-[#14532D]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22A447]" />
          <div>
            <p className="font-bold">Enquiry Submitted Successfully</p>
            <p className="mt-1 text-xs text-[#4B5563]">
              Reference ID: <span className="font-semibold">{referenceId}</span>.
              Our irrigation engineering team will review your message and
              follow up shortly.
            </p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{serverError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className={`${inputBase} ${
                errors.fullName
                  ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                  : "border-[#D4E2D6] focus:border-[#14532D] focus:ring-[#22A447]/20"
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
            >
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className={`${inputBase} ${
                errors.email
                  ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                  : "border-[#D4E2D6] focus:border-[#14532D] focus:ring-[#22A447]/20"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
            >
              Phone Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
              className={`${inputBase} ${
                errors.phone
                  ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                  : "border-[#D4E2D6] focus:border-[#14532D] focus:ring-[#22A447]/20"
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="companyName"
              className="block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
            >
              Company Name
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Farm, firm, or organization"
              className={`${inputBase} border-[#D4E2D6] focus:border-[#14532D] focus:ring-[#22A447]/20`}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
          >
            Subject *
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Product quote, agricultural layout, landscape controller enquiry..."
            className={`${inputBase} ${
              errors.subject
                ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                : "border-[#D4E2D6] focus:border-[#14532D] focus:ring-[#22A447]/20"
            }`}
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
          >
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your site area, water source, crop or turf requirements..."
            className={`${inputBase} ${
              errors.message
                ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                : "border-[#D4E2D6] focus:border-[#14532D] focus:ring-[#22A447]/20"
            }`}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0F3F22] disabled:opacity-60 transition-colors sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Enquiry
            </>
          )}
        </button>
      </form>
    </div>
  );
}
