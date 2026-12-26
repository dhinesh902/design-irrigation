"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ChevronDown,
  Globe,
} from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { productCategories } from "@/data/products";
import { apiService } from "@/services/apiService";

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

interface ContactFormProps {
  bottomSlot?: React.ReactNode;
}

export function ContactForm({ bottomSlot }: ContactFormProps) {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "";

  const [selectedProduct, setSelectedProduct] = useState("");
  const [prevInitialSubject, setPrevInitialSubject] = useState(initialSubject);
  const [subject, setSubject] = useState(initialSubject);
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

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
      nextErrors.subject = "Please select a purpose.";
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
    setSuccessMessage(null);
    const clientErrors = validate();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    const interestedParts = [selectedProduct, subject.trim()].filter(Boolean);
    const interested = interestedParts.join(" — ") || "General Enquiry";

    const contextLines: string[] = [];
    if (companyName.trim()) contextLines.push(`Company: ${companyName.trim()}`);
    if (address.trim()) contextLines.push(`Address: ${address.trim()}`);
    if (city.trim()) contextLines.push(`City/District: ${city.trim()}`);

    const composedDescription =
      contextLines.length > 0
        ? `${message.trim()}\n\n[${contextLines.join(" | ")}]`
        : message.trim();

    setSubmitting(true);
    try {
      const res = await apiService.submitContactUs({
        fullname: fullName.trim(),
        mobile: phone.trim(),
        email: email.trim(),
        interested,
        description: composedDescription,
      });
      setSuccessMessage(res.message || "Contact submitted successfully");
      setSelectedProduct("");
      setFullName("");
      setCompanyName("");
      setAddress("");
      setCity("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Network error while submitting your message. Please try again or reach us via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "h-12 w-full rounded-md bg-[#F2F7FA] px-4 text-sm text-[#0F172A] placeholder:text-[#0F172A]/60 border border-transparent transition-colors focus:bg-white focus:outline-none focus:ring-2";

  return (
    <div
      id="contact-form"
      className="rounded-2xl border border-[#CBE3F2] bg-white p-6 shadow-[0_14px_40px_rgba(38,97,156,0.06)] sm:p-10 lg:p-12"
    >
      {/* Top 2-Column Editorial Form matching Reference Image 2 */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Sidebar Info Column */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0076B6]">
              Contact Now
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.5rem] leading-[1.1]">
              Get in Touch with Us
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#0F172A]">
              Do you have questions for Design Irrigation, would you like to
              know more about a product or service, or leave us a message?
            </p>

            {/* Circular Soft-Cream Social Buttons */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F7FA] text-[#0F172A] transition-colors hover:bg-[#0076B6] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>

              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F7FA] text-[#0F172A] transition-colors hover:bg-[#0076B6] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F7FA] text-[#0F172A] transition-colors hover:bg-[#0076B6] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>

              <a
                href={siteConfig.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation Website Updates"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F7FA] text-[#0F172A] transition-colors hover:bg-[#0076B6] hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8">
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-[#0076B6] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-xs transition-colors hover:bg-[#26619C]"
              >
                WhatsApp Quick Chat
              </a>
            </div>
          </div>
        </div>

        {/* Right 2-Column Clean Input Form */}
        <div className="lg:col-span-8">
          {successMessage && (
            <div
              role="status"
              className="mb-5 flex items-start gap-3 rounded-md border border-[#0076B6]/30 bg-[#F2F7FA] p-4 text-sm text-[#0076B6]"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0076B6]" />
              <div>
                <p className="font-bold">{successMessage}</p>
                <p className="mt-0.5 text-xs text-[#0F172A]">
                  Our team will review your inquiry and contact you shortly.
                </p>
              </div>
            </div>
          )}

          {serverError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <p>{serverError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Select Product Category */}
              <div className="relative">
                <label htmlFor="productCategory" className="sr-only">
                  Select Product Category
                </label>
                <select
                  id="productCategory"
                  name="productCategory"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className={`${inputBase} appearance-none pr-9 border-[#CBE3F2]/40 focus:border-[#0076B6] focus:ring-[#0076B6]/25`}
                >
                  <option value="">Click to select Product</option>
                  {productCategories.map((cat) => (
                    <option key={cat.slug} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                  <option value="Complete Turnkey System">
                    Complete Turnkey System
                  </option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]" />
              </div>

              {/* Select Purpose / Subject */}
              <div>
                <div className="relative">
                  <label htmlFor="subject" className="sr-only">
                    Select Purpose
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`${inputBase} appearance-none pr-9 ${
                      errors.subject
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "focus:border-[#0076B6] focus:ring-[#0076B6]/25"
                    }`}
                  >
                    <option value="">Click to select Purpose *</option>
                    {subjectOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]" />
                </div>
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                )}
              </div>

              {/* Name */}
              <div>
                <label htmlFor="fullName" className="sr-only">
                  Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Name *"
                  className={`${inputBase} ${
                    errors.fullName
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#0076B6] focus:ring-[#0076B6]/25"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              {/* Company / Organization */}
              <div>
                <label htmlFor="companyName" className="sr-only">
                  Company or Farm Name
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Company / Farm Name"
                  className={`${inputBase} focus:border-[#0076B6] focus:ring-[#0076B6]/25`}
                />
              </div>

              {/* Address */}
              <div>
                <label htmlFor="address" className="sr-only">
                  Address
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Address"
                  className={`${inputBase} focus:border-[#0076B6] focus:ring-[#0076B6]/25`}
                />
              </div>

              {/* City / Town / District */}
              <div>
                <label htmlFor="city" className="sr-only">
                  City / Town / District
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City / Town / District"
                  className={`${inputBase} focus:border-[#0076B6] focus:ring-[#0076B6]/25`}
                />
              </div>

              {/* E-Mail */}
              <div>
                <label htmlFor="email" className="sr-only">
                  E-Mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E-Mail *"
                  className={`${inputBase} ${
                    errors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#0076B6] focus:ring-[#0076B6]/25"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Tel / Mobile */}
              <div>
                <label htmlFor="phone" className="sr-only">
                  Tel / Mobile
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Tel / Mobile *"
                  className={`${inputBase} ${
                    errors.phone
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#0076B6] focus:ring-[#0076B6]/25"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              {/* Comment / Message */}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="sr-only">
                  Comment / Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Comment / Message *"
                  className={`w-full rounded-md bg-[#F2F7FA] p-4 text-sm text-[#0F172A] placeholder:text-[#0F172A]/60 border border-transparent transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.message
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#0076B6] focus:ring-[#0076B6]/25"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0076B6] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-white shadow-xs transition-colors hover:bg-[#26619C] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Embedded Offices & Map View Inside Form Container */}
      {bottomSlot && (
        <div className="mt-10 border-t border-[#CBE3F2] pt-10">
          {bottomSlot}
        </div>
      )}
    </div>
  );
}
