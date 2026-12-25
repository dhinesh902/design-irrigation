"use client";

import { useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Globe,
  Loader2,
  Paperclip,
  Send,
  X,
} from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { productCategories } from "@/data/products";

interface QuoteFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  applicationType?: string;
  projectLocation?: string;
  projectType?: string;
  requiredProducts?: string;
  projectDescription?: string;
  attachment?: string;
}

const applicationTypes = [
  "Agricultural / Plantation",
  "Landscape & Turf",
  "Golf & Sports Turf",
  "Commercial Campus / Industrial",
  "Residential Garden / Estate",
  "Water Features / Rainwater Harvesting",
];

const projectTypes = [
  "New Irrigation Installation",
  "System Upgrade / Retrofit",
  "Drip & Material Counter Supply",
  "Turnkey Design & Commissioning",
  "Annual Maintenance Contract",
];

const areaUnits = ["Sq.ft", "Acre", "Hectare"] as const;
const contactMethods = ["Email", "Phone", "WhatsApp"] as const;

interface SendQuoteFormProps {
  bottomSlot?: React.ReactNode;
}

export function SendQuoteForm({ bottomSlot }: SendQuoteFormProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [applicationType, setApplicationType] = useState("");
  const [projectLocation, setProjectLocation] = useState("");
  const [projectType, setProjectType] = useState("");
  const [requiredProducts, setRequiredProducts] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [estimatedArea, setEstimatedArea] = useState("");
  const [areaUnit, setAreaUnit] = useState<string>("");
  const [preferredContactMethod, setPreferredContactMethod] = useState<string>("");
  const [attachment, setAttachment] = useState<File | null>(null);

  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setAttachment(null);
      setErrors((prev) => ({ ...prev, attachment: undefined }));
      return;
    }

    const isPdfOrImage =
      file.type === "application/pdf" || file.type.startsWith("image/");
    if (!isPdfOrImage) {
      setErrors((prev) => ({
        ...prev,
        attachment: "Please upload a valid PDF or image file.",
      }));
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        attachment: "File size must be under 10 MB.",
      }));
      e.target.value = "";
      return;
    }

    setErrors((prev) => ({ ...prev, attachment: undefined }));
    setAttachment(file);
  };

  const clearAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setErrors((prev) => ({ ...prev, attachment: undefined }));
  };

  const validate = (): QuoteFormErrors => {
    const next: QuoteFormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.trim().length < 6) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!applicationType.trim()) {
      next.applicationType = "Please select an application type.";
    }
    if (projectLocation.trim().length < 2) {
      next.projectLocation = "Please enter the project location.";
    }
    if (!projectType.trim()) {
      next.projectType = "Please select a project type.";
    }
    if (!requiredProducts.trim()) {
      next.requiredProducts = "Please select required products.";
    }
    if (projectDescription.trim().length < 10) {
      next.projectDescription =
        "Please describe your project (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const clientErrors = validate();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    const details: string[] = [
      `Application Type: ${applicationType}`,
      `Project Type: ${projectType}`,
      `Project Location: ${projectLocation.trim()}`,
      `Required Products: ${requiredProducts}`,
    ];
    if (quantity.trim()) details.push(`Quantity: ${quantity.trim()}`);
    if (estimatedArea.trim()) {
      details.push(
        `Estimated Area: ${estimatedArea.trim()}${areaUnit ? ` ${areaUnit}` : ""
        }`
      );
    } else if (areaUnit) {
      details.push(`Preferred Area Unit: ${areaUnit}`);
    }
    if (preferredContactMethod) {
      details.push(`Preferred Contact Method: ${preferredContactMethod}`);
    }
    if (attachment) {
      details.push(
        `Attachment: ${attachment.name} (${Math.max(
          1,
          Math.round(attachment.size / 1024)
        )} KB)`
      );
    }

    const composedMessage = `${projectDescription.trim()}\n\n[${details.join(
      " | "
    )}]`;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          companyName: companyName.trim(),
          subject: `Quote Request: ${requiredProducts} (${applicationType})`,
          message: composedMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Unable to submit quote request.");
        return;
      }

      setReferenceId(data.referenceId);
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setApplicationType("");
      setProjectLocation("");
      setProjectType("");
      setRequiredProducts("");
      setProjectDescription("");
      setQuantity("");
      setEstimatedArea("");
      setAreaUnit("");
      setPreferredContactMethod("");
      clearAttachment();
      setErrors({});
    } catch {
      setServerError(
        "Network error while submitting your quote request. Please try again or reach us via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "h-12 w-full rounded-md bg-[#E8F5F1] px-4 text-sm text-[#123C46] placeholder:text-[#3E626A] border border-transparent transition-colors focus:bg-white focus:outline-none focus:ring-2";

  return (
    <div
      id="send-quote-form"
      className="rounded-2xl border border-[#8BCBC1] bg-white p-6 shadow-[0_14px_40px_rgba(18,60,70,0.06)] sm:p-10 lg:p-12"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Sidebar Editorial Column matching ContactForm */}
        <div className="flex flex-col justify-between lg:col-span-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#176B70]">
              Estimate &amp; BOQ
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-[#123C46] sm:text-4xl lg:text-[2.45rem]">
              Send Quote Request
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#3E626A]">
              Share your site area, application type, and required irrigation
              components to receive a customized Bill of Quantities (BOQ) and
              project quote from our Erode or Coimbatore engineering desk.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Design Irrigation on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F5F1] text-[#123C46] transition-colors hover:bg-[#176B70] hover:text-white"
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F5F1] text-[#123C46] transition-colors hover:bg-[#176B70] hover:text-white"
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F5F1] text-[#123C46] transition-colors hover:bg-[#176B70] hover:text-white"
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F5F1] text-[#123C46] transition-colors hover:bg-[#176B70] hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right 2-Column Quote Input Form */}
        <div className="lg:col-span-8">
          {referenceId && (
            <div
              role="status"
              className="mb-5 flex items-start gap-3 rounded-md border border-[#176B70]/30 bg-[#E8F5F1] p-4 text-sm text-[#176B70]"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#176B70]" />
              <div>
                <p className="font-bold">Quote Request Sent Successfully</p>
                <p className="mt-0.5 text-xs text-[#3E626A]">
                  Reference ID:{" "}
                  <span className="font-semibold">{referenceId}</span>. Our
                  sales engineering team will review your requirements and get
                  back shortly.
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
              {/* Full Name */}
              <div>
                <label htmlFor="quote-fullName" className="sr-only">
                  Full Name
                </label>
                <input
                  id="quote-fullName"
                  name="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name *"
                  className={`${inputBase} ${errors.fullName
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#176B70] focus:ring-[#176B70]/25"
                    }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="quote-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className={`${inputBase} ${errors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#176B70] focus:ring-[#176B70]/25"
                    }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="quote-phone" className="sr-only">
                  Phone Number
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number *"
                  className={`${inputBase} ${errors.phone
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#176B70] focus:ring-[#176B70]/25"
                    }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              {/* Company Name */}
              <div>
                <label htmlFor="quote-companyName" className="sr-only">
                  Company Name
                </label>
                <input
                  id="quote-companyName"
                  name="companyName"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Company Name"
                  className={`${inputBase} focus:border-[#176B70] focus:ring-[#176B70]/25`}
                />
              </div>

              {/* Application Type */}
              <div>
                <div className="relative">
                  <label htmlFor="quote-applicationType" className="sr-only">
                    Application Type
                  </label>
                  <select
                    id="quote-applicationType"
                    name="applicationType"
                    value={applicationType}
                    onChange={(e) => setApplicationType(e.target.value)}
                    className={`${inputBase} appearance-none pr-9 ${errors.applicationType
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "focus:border-[#176B70] focus:ring-[#176B70]/25"
                      }`}
                  >
                    <option value="">Application Type *</option>
                    {applicationTypes.map((app) => (
                      <option key={app} value={app}>
                        {app}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3E626A]" />
                </div>
                {errors.applicationType && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.applicationType}
                  </p>
                )}
              </div>

              {/* Project Location */}
              <div>
                <label htmlFor="quote-projectLocation" className="sr-only">
                  Project Location
                </label>
                <input
                  id="quote-projectLocation"
                  name="projectLocation"
                  type="text"
                  value={projectLocation}
                  onChange={(e) => setProjectLocation(e.target.value)}
                  placeholder="Project Location (City / District) *"
                  className={`${inputBase} ${errors.projectLocation
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#176B70] focus:ring-[#176B70]/25"
                    }`}
                />
                {errors.projectLocation && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.projectLocation}
                  </p>
                )}
              </div>

              {/* Project Type */}
              <div>
                <div className="relative">
                  <label htmlFor="quote-projectType" className="sr-only">
                    Project Type
                  </label>
                  <select
                    id="quote-projectType"
                    name="projectType"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className={`${inputBase} appearance-none pr-9 ${errors.projectType
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "focus:border-[#176B70] focus:ring-[#176B70]/25"
                      }`}
                  >
                    <option value="">Project Type *</option>
                    {projectTypes.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3E626A]" />
                </div>
                {errors.projectType && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.projectType}
                  </p>
                )}
              </div>

              {/* Required Products */}
              <div>
                <div className="relative">
                  <label htmlFor="quote-requiredProducts" className="sr-only">
                    Required Products
                  </label>
                  <select
                    id="quote-requiredProducts"
                    name="requiredProducts"
                    value={requiredProducts}
                    onChange={(e) => setRequiredProducts(e.target.value)}
                    className={`${inputBase} appearance-none pr-9 ${errors.requiredProducts
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "focus:border-[#176B70] focus:ring-[#176B70]/25"
                      }`}
                  >
                    <option value="">Required Products *</option>
                    {productCategories.map((cat) => (
                      <option key={cat.slug} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                    <option value="Complete Turnkey Irrigation Package">
                      Complete Turnkey Irrigation Package
                    </option>
                    <option value="Multiple Products (Described Below)">
                      Multiple Products (Described Below)
                    </option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3E626A]" />
                </div>
                {errors.requiredProducts && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.requiredProducts}
                  </p>
                )}
              </div>

              {/* Quantity */}
              <div>
                <label htmlFor="quote-quantity" className="sr-only">
                  Quantity
                </label>
                <input
                  id="quote-quantity"
                  name="quantity"
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Quantity (e.g., 500 m, 25 rotors)"
                  className={`${inputBase} focus:border-[#176B70] focus:ring-[#176B70]/25`}
                />
              </div>

              {/* Estimated Area */}
              <div>
                <label htmlFor="quote-estimatedArea" className="sr-only">
                  Estimated Area
                </label>
                <input
                  id="quote-estimatedArea"
                  name="estimatedArea"
                  type="text"
                  value={estimatedArea}
                  onChange={(e) => setEstimatedArea(e.target.value)}
                  placeholder="Estimated Area"
                  className={`${inputBase} focus:border-[#176B70] focus:ring-[#176B70]/25`}
                />
              </div>

              {/* Area Unit (Optional Dropdown: Sq.ft / Acre / Hectare) */}
              <div className="relative">
                <label htmlFor="quote-areaUnit" className="sr-only">
                  Area Unit
                </label>
                <select
                  id="quote-areaUnit"
                  name="areaUnit"
                  value={areaUnit}
                  onChange={(e) => setAreaUnit(e.target.value)}
                  className={`${inputBase} appearance-none pr-9 focus:border-[#176B70] focus:ring-[#176B70]/25`}
                >
                  <option value="">Area Unit (Optional)</option>
                  {areaUnits.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3E626A]" />
              </div>

              {/* Preferred Contact Method (Optional Dropdown: Email / Phone / WhatsApp) */}
              <div className="relative">
                <label
                  htmlFor="quote-preferredContactMethod"
                  className="sr-only"
                >
                  Preferred Contact Method
                </label>
                <select
                  id="quote-preferredContactMethod"
                  name="preferredContactMethod"
                  value={preferredContactMethod}
                  onChange={(e) => setPreferredContactMethod(e.target.value)}
                  className={`${inputBase} appearance-none pr-9 focus:border-[#176B70] focus:ring-[#176B70]/25`}
                >
                  <option value="">Preferred Contact Method (Optional)</option>
                  {contactMethods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3E626A]" />
              </div>

              {/* Attachment (Optional File Upload: PDF / Image) */}
              <div className="sm:col-span-2">
                <label htmlFor="quote-attachment" className="sr-only">
                  Attachment (PDF / Image)
                </label>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-dashed border-[#8BCBC1] bg-[#E8F5F1] px-4 py-3 text-sm text-[#123C46]">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Paperclip className="h-4 w-4 shrink-0 text-[#176B70]" />
                    <span className="truncate text-xs text-[#3E626A] sm:text-sm">
                      {attachment
                        ? `${attachment.name} (${Math.max(
                          1,
                          Math.round(attachment.size / 1024)
                        )} KB)`
                        : "Attachment: Upload site layout / drawing (PDF or Image, optional)"}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {attachment && (
                      <button
                        type="button"
                        onClick={clearAttachment}
                        aria-label="Remove attachment"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#123C46] hover:bg-red-50 hover:text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="rounded-md border border-[#176B70] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#176B70] transition-colors hover:bg-[#176B70] hover:text-white"
                    >
                      {attachment ? "Change File" : "Choose File"}
                    </button>
                  </div>

                  <input
                    ref={fileInputRef}
                    id="quote-attachment"
                    name="attachment"
                    type="file"
                    accept=".pdf,application/pdf,image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </div>
                {errors.attachment && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.attachment}
                  </p>
                )}
              </div>

              {/* Project Description */}
              <div className="sm:col-span-2">
                <label htmlFor="quote-projectDescription" className="sr-only">
                  Project Description
                </label>
                <textarea
                  id="quote-projectDescription"
                  name="projectDescription"
                  rows={5}
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Project Description (crop/turf details, water source, pressure or timeline) *"
                  className={`w-full rounded-md bg-[#E8F5F1] p-4 text-sm text-[#123C46] placeholder:text-[#3E626A] border border-transparent transition-colors focus:bg-white focus:outline-none focus:ring-2 ${errors.projectDescription
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-[#176B70] focus:ring-[#176B70]/25"
                    }`}
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.projectDescription}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#176B70] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-white shadow-xs transition-colors hover:bg-[#123C46] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Quote...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Quote
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Embedded Offices & Map View Inside Form Container */}
      {bottomSlot && (
        <div className="mt-10 border-t border-[#8BCBC1] pt-10">
          {bottomSlot}
        </div>
      )}
    </div>
  );
}
