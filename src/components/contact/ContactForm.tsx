"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  User,
  Mail,
  Phone,
  LayoutGrid,
  MessageSquare,
  ChevronDown,
  MessageCircle,
  Clock,
} from "lucide-react";
import { getWhatsAppHref } from "@/config/site";

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const subjectPresets = [
  "Drip Irrigation Materials & Counter Sale",
  "Turf & Golf Sprinkler Installation",
  "Agriculture / Plantation Irrigation",
  "Smart Irrigation & Automation",
  "Rainwater Harvesting / Water Features",
  "Swimming Pool Electro-Mechanical",
  "Product Quote",
  "General Enquiry",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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

  const subjectOptions =
    subject && !subjectPresets.includes(subject)
      ? [subject, ...subjectPresets]
      : subjectPresets;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phone.trim().length < 6) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = "Please select a subject.";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please enter your message (at least 10 characters).";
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
          companyName: "",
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
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setServerError(
        "Network error while submitting your message. Please try again or reach us via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="contact-form"
      className="overflow-hidden rounded-3xl border border-[#DCE7DD] bg-white shadow-[0_18px_50px_rgba(20,83,45,0.08)]"
    >
      {/* Sleek Forest Green Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#14532D] px-6 py-5 text-white sm:px-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
            Direct Enquiry Form
          </p>
          <h2 className="mt-1 font-heading text-2xl font-extrabold text-white">
            We&rsquo;re Here to Help
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-100">
          <Clock className="h-3.5 w-3.5 text-[#4ADE80]" />
          Prompt Engineering Reply
        </span>
      </div>

      {/* Form Body */}
      <div className="p-6 sm:p-8">
        <p className="text-sm leading-relaxed text-[#4B5563]">
          Share your project requirements, site location, or product needs and
          our irrigation team will respond shortly.
        </p>

        {referenceId && (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-xl border border-[#22A447]/30 bg-[#F0F9F2] p-4 text-sm text-[#14532D]"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22A447]" />
            <div>
              <p className="font-bold">Message Sent Successfully</p>
              <p className="mt-0.5 text-xs text-[#4B5563]">
                Reference ID:{" "}
                <span className="font-semibold">{referenceId}</span>. Our
                team will contact you shortly.
              </p>
            </div>
          </div>
        )}

        {serverError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <p>{serverError}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
              >
                Full Name *
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#168AAD]" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className={`h-11 w-full rounded-xl border bg-[#FAFDF9] pl-10 pr-4 text-sm text-[#111827] placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.fullName
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "border-[#DCE7DD] focus:border-[#22A447] focus:ring-[#22A447]/20"
                  }`}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
              >
                Email Address *
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#168AAD]" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`h-11 w-full rounded-xl border bg-[#FAFDF9] pl-10 pr-4 text-sm text-[#111827] placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "border-[#DCE7DD] focus:border-[#22A447] focus:ring-[#22A447]/20"
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
              >
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#168AAD]" />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 90000 00000"
                  className={`h-11 w-full rounded-xl border bg-[#FAFDF9] pl-10 pr-4 text-sm text-[#111827] placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.phone
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "border-[#DCE7DD] focus:border-[#22A447] focus:ring-[#22A447]/20"
                  }`}
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
              )}
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
              >
                Subject *
              </label>
              <div className="relative">
                <LayoutGrid className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#168AAD]" />
                <select
                  id="subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={`h-11 w-full appearance-none rounded-xl border bg-[#FAFDF9] pl-10 pr-9 text-sm transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    subject ? "text-[#111827]" : "text-gray-400"
                  } ${
                    errors.subject
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "border-[#DCE7DD] focus:border-[#22A447] focus:ring-[#22A447]/20"
                  }`}
                >
                  <option value="">Choose enquiry topic</option>
                  {subjectOptions.map((opt) => (
                    <option key={opt} value={opt} className="text-[#111827]">
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
              </div>
              {errors.subject && (
                <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
              )}
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#14532D]"
            >
              Project Details / Message *
            </label>
            <div className="relative">
              <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#168AAD]" />
              <textarea
                id="message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your land area, crop or landscape type, city, and required irrigation products..."
                className={`w-full rounded-xl border bg-[#FAFDF9] py-3 pl-10 pr-4 text-sm text-[#111827] placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.message
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-[#DCE7DD] focus:border-[#22A447] focus:ring-[#22A447]/20"
                }`}
              />
            </div>
            {errors.message && (
              <p className="mt-1 text-xs text-red-600">{errors.message}</p>
            )}
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-[#14532D] px-7 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#1B7F37] disabled:opacity-60 transition-colors"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>

            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border border-[#22A447]/40 bg-[#F0F9F2] px-5 py-3.5 text-sm font-semibold text-[#14532D] hover:bg-[#22A447] hover:text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Quick Chat
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
