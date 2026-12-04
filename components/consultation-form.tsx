"use client"

import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { track } from "@vercel/analytics"
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react"
import { getEnquiryHref } from "@/lib/enquiry"

const propertyTypes = [
  "Luxury Apartment",
  "Penthouse",
  "Villa / Bungalow",
  "Private Residence / Estate",
  "Hospitality",
  "Residential Development",
  "Other",
]

const projectInterests = [
  { value: "smart-lighting-control", label: "Smart Lighting & Lighting Control" },
  { value: "home-automation", label: "Whole-Home Automation" },
  { value: "home-theatre-av", label: "Home Theatre & Audio Visual" },
  { value: "security-access-control", label: "Security & Access Control" },
  { value: "networking-infrastructure", label: "Networking & Infrastructure" },
  { value: "system-integration", label: "System Integration" },
  { value: "outdoor-automation", label: "Outdoor & Estate Automation" },
  { value: "complete-residential-technology", label: "Complete Residential Technology" },
  { value: "not-sure", label: "Not Sure — Need Guidance" },
]

const projectStages = [
  "Planning / Concept",
  "Architectural Design",
  "Construction",
  "Interior Execution",
  "Existing Property / Retrofit",
  "Hospitality Project",
  "Not Yet Decided",
]

const servicePrefill: Record<string, string> = {
  "smart-lighting-control": "smart-lighting-control",
  "home-automation": "home-automation",
  "home-theatre-av": "home-theatre-av",
  "security-access-control": "security-access-control",
  "networking-infrastructure": "networking-infrastructure",
  "system-integration": "system-integration",
  "outdoor-automation": "outdoor-automation",
}

type FormData = {
  name: string
  email: string
  phone: string
  propertyType: string
  interests: string[]
  projectLocation: string
  projectStage: string
  description: string
  preferredContact: string
  sourcePage: string
  sourcePlacement: string
  projectContext: string
  audience: string
}

type ErrorKey = "name" | "email" | "phone" | "contact" | "propertyType" | "interests"
type FormErrors = Partial<Record<ErrorKey, string>>
type SubmitStatus = "idle" | "handoff" | "error"

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  propertyType: "",
  interests: [],
  projectLocation: "",
  projectStage: "",
  description: "",
  preferredContact: "",
  sourcePage: "/",
  sourcePlacement: "direct",
  projectContext: "",
  audience: "",
}

const inputClassName = "w-full rounded-lg border border-foreground/20 bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 transition-colors focus:border-foreground/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone/50"

function safeSourcePage(value: string | null, fallback: string) {
  return value && /^\/(?!\/)[a-z0-9/_-]*$/i.test(value) ? value : fallback
}

function validateForm(formData: FormData): FormErrors {
  const errors: FormErrors = {}
  const email = formData.email.trim()
  const phone = formData.phone.trim()
  const phoneDigits = phone.replace(/\D/g, "")
  const phoneHasOnlyAllowedCharacters = /^[+\d().\s-]*$/.test(phone)

  if (formData.name.trim().length < 2) errors.name = "Please enter your full name."
  if (!formData.propertyType) errors.propertyType = "Please select a property type."
  if (formData.interests.length === 0) errors.interests = "Please choose at least one project interest."

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Enter a valid email address."
  }

  if (phone && (!phoneHasOnlyAllowedCharacters || phoneDigits.length < 7 || phoneDigits.length > 15)) {
    errors.phone = "Enter 7 to 15 digits, using an optional country code."
  }

  if ((!email || errors.email) && (!phone || errors.phone)) {
    errors.contact = "Provide at least one valid email address or phone number."
  }

  return errors
}

export function ConsultationForm() {
  const ref = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const formStarted = useRef(false)
  const submitLock = useRef(false)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle")
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const service = params.get("service") ?? ""
    const project = params.get("project")
    const source = params.get("source")
    const audience = params.get("audience")

    setFormData((current) => ({
      ...current,
      interests: servicePrefill[service]
        ? [servicePrefill[service]]
        : project === "mewar-kothi"
          ? ["smart-lighting-control"]
          : current.interests,
      sourcePage: safeSourcePage(params.get("page"), window.location.pathname),
      sourcePlacement: source && /^[a-z0-9-]{1,40}$/i.test(source) ? source : "direct",
      projectContext: project === "mewar-kothi" ? "Mewar Kothi Residence, Indore" : "",
      audience: audience === "architect" || audience === "interior-designer" || audience === "showroom" ? audience : "",
    }))

    const scrollToContact = () => {
      window.requestAnimationFrame(() => {
        const target = window.matchMedia("(max-width: 1023px)").matches
          ? document.getElementById("contact-form-card")
          : document.getElementById("contact-form")
        if (!target) return
        const top = window.scrollY + target.getBoundingClientRect().top - 96
        window.scrollTo({ top: Math.max(top, 0), behavior: "instant" })
      })
    }

    if (window.location.hash === "#contact-form") {
      if (document.readyState === "complete") scrollToContact()
      else window.addEventListener("load", scrollToContact, { once: true })
    }

    return () => window.removeEventListener("load", scrollToContact)
  }, [])

  const getAnalyticsContext = () => ({
    page_location: window.location.pathname,
    service_category: formData.interests.length ? formData.interests.join("|") : "unselected",
    cta_placement: formData.sourcePlacement,
    enquiry_source: formData.sourcePage,
  })

  const handleFocusCapture = () => {
    if (formStarted.current) return
    formStarted.current = true
    track("contact_form_start", getAnalyticsContext())
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.currentTarget
    setFormData((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[name as ErrorKey]
      if (name === "email" || name === "phone") delete next.contact
      return next
    })
    if (submitStatus === "handoff") {
      submitLock.current = false
      setSubmitStatus("idle")
    }
  }

  const toggleInterest = (value: string) => {
    setFormData((current) => ({
      ...current,
      interests: current.interests.includes(value)
        ? current.interests.filter((interest) => interest !== value)
        : [...current.interests, value],
    }))
    setErrors((current) => {
      const next = { ...current }
      delete next.interests
      return next
    })
    if (submitStatus === "handoff") {
      submitLock.current = false
      setSubmitStatus("idle")
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitLock.current) return

    const nextErrors = validateForm(formData)
    setErrors(nextErrors)
    setSubmitStatus("idle")

    if (Object.keys(nextErrors).length > 0) {
      track("contact_form_error", { ...getAnalyticsContext(), reason: "validation" })
      return
    }

    submitLock.current = true
    setIsSubmitting(true)
    track("contact_form_submit", { ...getAnalyticsContext(), method: "mailto" })

    const interestLabels = formData.interests
      .map((value) => projectInterests.find((interest) => interest.value === value)?.label)
      .filter(Boolean)
    const body = [
      `Full Name: ${formData.name.trim()}`,
      `Email Address: ${formData.email.trim() || "Not provided"}`,
      `Phone Number: ${formData.phone.trim() || "Not provided"}`,
      `Property Type: ${formData.propertyType}`,
      `Project Interests: ${interestLabels.join(", ")}`,
      `Project Location: ${formData.projectLocation.trim() || "Not provided"}`,
      `Project Stage: ${formData.projectStage || "Not provided"}`,
      `Preferred Contact Method: ${formData.preferredContact || "Not provided"}`,
      `Project Description: ${formData.description.trim() || "Not provided"}`,
      `Source Page: ${formData.sourcePage}`,
      `CTA Placement: ${formData.sourcePlacement}`,
      `Project Context: ${formData.projectContext || "Not provided"}`,
      `Audience: ${formData.audience || "Not specified"}`,
    ].join("\n")
    const subject = `Project Enquiry — ${formData.name.trim()}`
    const mailtoUrl = `mailto:info@supremedomotics.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    try {
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()))
      window.location.assign(mailtoUrl)
      setSubmitStatus("handoff")
    } catch {
      submitLock.current = false
      setSubmitStatus("error")
      track("contact_form_error", { ...getAnalyticsContext(), reason: "email_handoff" })
    } finally {
      setIsSubmitting(false)
    }
  }

  const retryHandoff = () => {
    submitLock.current = false
    setSubmitStatus("idle")
    formRef.current?.requestSubmit()
  }
  const whatsappMessage = formData.interests.length
    ? `Hello Supreme Domotics, I would like to discuss ${projectInterests.filter((interest) => formData.interests.includes(interest.value)).map((interest) => interest.label).join(", ")}. Please get in touch with me.`
    : "Hello Supreme Domotics, I would like to discuss a smart-home technology project. Please get in touch with me."
  const whatsappHref = `https://wa.me/919987796163?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <section id="contact-form" className="scroll-mt-24 bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-8 font-(family-name:--font-playfair) text-4xl font-medium leading-tight text-balance md:text-5xl">
              Let&apos;s discuss your project.
            </h2>
            <p className="mb-12 max-w-xl text-lg leading-relaxed text-foreground/70">
              Every residence has its own character, requirements and aspirations. Tell us a little about your project, and our team will help you explore the right technology approach.
            </p>

            <div className="flex flex-col gap-8">
              <div className="flex gap-6">
                <Phone aria-hidden="true" className="mt-1 size-6 shrink-0 text-foreground" />
                <div>
                  <h3 className="mb-2 text-lg font-medium">Phone</h3>
                  <a
                    href="tel:+919987796163"
                    onClick={() => track("phone_click", { placement: "contact_section", page_location: window.location.pathname })}
                    className="text-foreground/70 transition-colors hover:text-foreground"
                  >
                    +91 99877 96163
                  </a>
                </div>
              </div>
              <div className="flex gap-6">
                <Mail aria-hidden="true" className="mt-1 size-6 shrink-0 text-foreground" />
                <div>
                  <h3 className="mb-2 text-lg font-medium">Email</h3>
                  <a href="mailto:info@supremedomotics.in" className="text-foreground/70 transition-colors hover:text-foreground">
                    info@supremedomotics.in
                  </a>
                </div>
              </div>
              <div className="flex gap-6">
                <MapPin aria-hidden="true" className="mt-1 size-6 shrink-0 text-foreground" />
                <div>
                  <h3 className="mb-2 text-lg font-medium">Location</h3>
                  <p className="text-foreground/70">
                    608, 6th Floor, 72 Corp<br />
                    Saki Vihar Road, Sakinaka Junction<br />
                    Andheri East, Mumbai – 400072
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-foreground/10 pt-8">
              <p className="max-w-md text-sm leading-relaxed text-foreground/65">
                Your enquiry opens as an email draft for you to review and send. Read our{" "}
                <a href="/privacy" className="underline underline-offset-4 hover:text-foreground">Privacy Policy</a>.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            id="contact-form-card"
            className="scroll-mt-24 rounded-2xl bg-foreground/5 p-6 sm:p-8 lg:p-10"
          >
            <div className="mb-7">
              <h3 className="font-(family-name:--font-playfair) text-2xl font-medium md:text-3xl">Tell us about your project.</h3>
              <p className="mt-3 leading-relaxed text-foreground/65">Share a few details so we can understand your requirements before getting in touch.</p>
              {formData.projectContext && (
                <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                  Project reference: {formData.projectContext}. You can change the selected services below.
                </p>
              )}
            </div>

            <form
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              onFocusCapture={handleFocusCapture}
              className="flex flex-col gap-5"
            >
              <p className="text-sm text-foreground/60">Fields marked * are required. Provide an email address or a phone number.</p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">Full Name <span aria-hidden="true">*</span></label>
                  <input id="name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={inputClassName} placeholder="Your name" />
                  {errors.name && <p id="name-error" className="mt-2 text-sm text-red-700">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="propertyType" className="mb-2 block text-sm font-medium">Property Type <span aria-hidden="true">*</span></label>
                  <select id="propertyType" name="propertyType" value={formData.propertyType} onChange={handleChange} required aria-invalid={Boolean(errors.propertyType)} aria-describedby={errors.propertyType ? "property-error" : undefined} className={inputClassName}>
                    <option value="">Select property type</option>
                    {propertyTypes.map((property) => <option key={property} value={property}>{property}</option>)}
                  </select>
                  {errors.propertyType && <p id="property-error" className="mt-2 text-sm text-red-700">{errors.propertyType}</p>}
                </div>
              </div>

              <fieldset aria-describedby={errors.contact ? "contact-error" : "contact-hint"}>
                <legend className="mb-2 text-sm font-medium">Email Address or Phone Number <span aria-hidden="true">*</span></legend>
                <p id="contact-hint" className="mb-3 text-sm text-foreground/60">At least one is required; both are welcome.</p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium">Email Address</label>
                    <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={formData.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={inputClassName} placeholder="you@example.com" />
                    {errors.email && <p id="email-error" className="mt-2 text-sm text-red-700">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium">Phone Number</label>
                    <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} className={inputClassName} placeholder="+91" />
                    {errors.phone && <p id="phone-error" className="mt-2 text-sm text-red-700">{errors.phone}</p>}
                  </div>
                </div>
                {errors.contact && <p id="contact-error" className="mt-2 text-sm text-red-700" role="alert">{errors.contact}</p>}
              </fieldset>

              <fieldset aria-describedby={errors.interests ? "interests-error" : "interests-hint"}>
                <legend className="mb-2 text-sm font-medium">Primary Project Interest <span aria-hidden="true">*</span></legend>
                <p id="interests-hint" className="mb-3 text-sm text-foreground/60">Select all that apply.</p>
                <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
                  {projectInterests.map((interest) => (
                    <label key={interest.value} htmlFor={`interest-${interest.value}`} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-foreground/80">
                      <input id={`interest-${interest.value}`} type="checkbox" checked={formData.interests.includes(interest.value)} onChange={() => toggleInterest(interest.value)} aria-invalid={Boolean(errors.interests)} className="mt-1 size-4 shrink-0 accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone" />
                      <span>{interest.label}</span>
                    </label>
                  ))}
                </div>
                {errors.interests && <p id="interests-error" className="mt-2 text-sm text-red-700" role="alert">{errors.interests}</p>}
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="projectLocation" className="mb-2 block text-sm font-medium">Project Location <span className="font-normal text-foreground/55">(optional)</span></label>
                  <input id="projectLocation" name="projectLocation" type="text" autoComplete="address-level2" value={formData.projectLocation} onChange={handleChange} className={inputClassName} placeholder="City or region" />
                </div>
                <div>
                  <label htmlFor="projectStage" className="mb-2 block text-sm font-medium">Project Stage <span className="font-normal text-foreground/55">(optional)</span></label>
                  <select id="projectStage" name="projectStage" value={formData.projectStage} onChange={handleChange} className={inputClassName}>
                    <option value="">Select a stage</option>
                    {projectStages.map((stage) => <option key={stage} value={stage}>{stage}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="preferredContact" className="mb-2 block text-sm font-medium">Preferred Contact Method <span className="font-normal text-foreground/55">(optional)</span></label>
                <select id="preferredContact" name="preferredContact" value={formData.preferredContact} onChange={handleChange} className={inputClassName}>
                  <option value="">No preference</option>
                  <option value="Phone">Phone</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Email">Email</option>
                </select>
              </div>

              <div>
                <label htmlFor="description" className="mb-2 block text-sm font-medium">Brief Project Description <span className="font-normal text-foreground/55">(optional)</span></label>
                <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4} maxLength={2000} className={`${inputClassName} resize-y`} placeholder="A few words about the property or what you have in mind" />
              </div>

              <button type="submit" disabled={isSubmitting || submitStatus === "handoff"} className="flex w-full items-center justify-center gap-2 rounded-lg bg-foreground py-4 font-medium text-background transition-all hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? "Preparing email…" : submitStatus === "handoff" ? "Email Draft Requested" : "Submit Enquiry"}
                {!isSubmitting && submitStatus !== "handoff" && <ArrowRight aria-hidden="true" className="size-5" />}
              </button>

              {submitStatus === "handoff" && (
                <div role="status" aria-live="polite" className="rounded-lg border border-foreground/15 bg-background p-4 text-sm leading-relaxed text-foreground/80">
                  Your device should open an email draft addressed to info@supremedomotics.in. Review it and select Send to deliver your enquiry; this website cannot confirm receipt. If no draft opens, contact us by <a href="tel:+919987796163" onClick={() => track("phone_click", { placement: "form_handoff", page_location: window.location.pathname })} className="underline underline-offset-4">phone</a> or <a href={whatsappHref} onClick={() => track("whatsapp_click", { source: "form_handoff", page_location: window.location.pathname, service_category: formData.interests.join("|") || "unselected" })} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a>.
                </div>
              )}
              {submitStatus === "error" && (
                <div role="alert" className="rounded-lg border border-foreground/15 bg-background p-4 text-sm leading-relaxed text-foreground/80">
                  We couldn&apos;t prepare the email draft. Please try again or contact our team directly by <a href="tel:+919987796163" onClick={() => track("phone_click", { placement: "form_error", page_location: window.location.pathname })} className="underline underline-offset-4">phone</a> or <a href={whatsappHref} onClick={() => track("whatsapp_click", { source: "form_error", page_location: window.location.pathname, service_category: formData.interests.join("|") || "unselected" })} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a>.
                  <button type="button" onClick={retryHandoff} className="ml-2 font-medium underline underline-offset-4">Try again</button>
                </div>
              )}

              <p className="text-center text-xs leading-relaxed text-foreground/55">
                Your details are included only in the email draft you choose to send. See our <a href="/privacy" className="underline underline-offset-4 hover:text-foreground">Privacy Policy</a>.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
