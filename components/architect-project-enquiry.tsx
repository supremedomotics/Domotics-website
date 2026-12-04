"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { track } from "@vercel/analytics"

const professionalRoles = [
  "Architect",
  "Interior Designer",
  "Lighting Designer",
  "Developer",
  "Project Consultant",
  "Other",
]

const projectTypes = [
  "Private Residence",
  "Villa or Estate",
  "Apartment or Penthouse",
  "Residential Development",
  "Hospitality Environment",
  "Other",
]

const projectStages = [
  "Concept",
  "Design Development",
  "Construction Documentation",
  "Under Construction",
  "Interior Execution",
  "Completed",
]

type EnquiryData = {
  name: string
  company: string
  email: string
  phone: string
  professionalRole: string
  location: string
  projectType: string
  projectStage: string
  description: string
}

const initialData: EnquiryData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  professionalRole: "",
  location: "",
  projectType: "",
  projectStage: "",
  description: "",
}

const fieldClassName = "w-full rounded-md border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
const labelClassName = "mb-2 block text-sm font-medium text-foreground"

export function ArchitectProjectEnquiry() {
  const [formData, setFormData] = useState<EnquiryData>(initialData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionNotice, setSubmissionNotice] = useState("")

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setSubmissionNotice("")
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmissionNotice("")

    const subject = `Architects & Designers Project Enquiry — ${formData.name}`
    const body = [
      "Architects & Interior Designers Project Enquiry",
      "",
      `Name: ${formData.name}`,
      `Company or Studio: ${formData.company || "Not provided"}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || "Not provided"}`,
      `Professional role: ${formData.professionalRole}`,
      `Project location: ${formData.location || "Not provided"}`,
      `Project type: ${formData.projectType || "Not provided"}`,
      `Project stage: ${formData.projectStage || "Not provided"}`,
      "",
      "Project description:",
      formData.description,
    ].join("\n")

    try {
      track("contact_form_submit_attempt", { method: "mailto", context: "architects_designers" })
      window.location.href = `mailto:info@supremedomotics.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setSubmissionNotice("A draft should open in your email app. Review and send it to complete your enquiry; this website cannot confirm email delivery.")
    } catch {
      setSubmissionNotice("The email draft could not be opened. Please contact info@supremedomotics.in directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="architect-enquiry" className="scroll-mt-24 bg-background px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone">Project enquiry</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight text-foreground md:text-5xl">
            Tell us about your project.
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
            Share the brief, design stage and people involved. We&apos;ll use the details to understand where technology coordination may be useful.
          </p>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Submitting opens a prefilled email draft. Please review and send the message from your email app; this website does not send or verify it.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" aria-describedby="enquiry-delivery-note">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="architect-name" className={labelClassName}>Name</label>
              <input id="architect-name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} required maxLength={120} className={fieldClassName} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="architect-company" className={labelClassName}>Company or Studio</label>
              <input id="architect-company" name="company" type="text" autoComplete="organization" value={formData.company} onChange={handleChange} maxLength={160} className={fieldClassName} placeholder="Your practice or company" />
            </div>
            <div>
              <label htmlFor="architect-email" className={labelClassName}>Email</label>
              <input id="architect-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required maxLength={254} className={fieldClassName} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="architect-phone" className={labelClassName}>Phone</label>
              <input id="architect-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern={String.raw`(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)\+?[0-9() .-]+`} title="Enter 7 to 15 digits; spaces, +, hyphens and parentheses are optional." value={formData.phone} onChange={handleChange} className={fieldClassName} placeholder="+91 XXXXX XXXXX" />
            </div>
            <div>
              <label htmlFor="architect-role" className={labelClassName}>Professional role</label>
              <select id="architect-role" name="professionalRole" value={formData.professionalRole} onChange={handleChange} required className={fieldClassName}>
                <option value="">Select your role</option>
                {professionalRoles.map((role) => <option key={role} value={role}>{role}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="architect-location" className={labelClassName}>Project location</label>
              <input id="architect-location" name="location" type="text" autoComplete="address-level2" value={formData.location} onChange={handleChange} maxLength={160} className={fieldClassName} placeholder="City or region" />
            </div>
            <div>
              <label htmlFor="architect-project-type" className={labelClassName}>Project type</label>
              <select id="architect-project-type" name="projectType" value={formData.projectType} onChange={handleChange} className={fieldClassName}>
                <option value="">Select project type</option>
                {projectTypes.map((projectType) => <option key={projectType} value={projectType}>{projectType}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="architect-project-stage" className={labelClassName}>Project stage</label>
              <select id="architect-project-stage" name="projectStage" value={formData.projectStage} onChange={handleChange} className={fieldClassName}>
                <option value="">Select project stage</option>
                {projectStages.map((projectStage) => <option key={projectStage} value={projectStage}>{projectStage}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="architect-description" className={labelClassName}>Brief project description</label>
            <textarea id="architect-description" name="description" value={formData.description} onChange={handleChange} required minLength={10} maxLength={1200} rows={5} className={`${fieldClassName} resize-y`} placeholder="A little about the brief, design team and technology under consideration" />
          </div>
          <button type="submit" disabled={isSubmitting} className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {isSubmitting ? "Preparing email draft…" : "Prepare Email Enquiry"}
            {!isSubmitting && <ArrowRight aria-hidden="true" className="size-4" />}
          </button>
          {submissionNotice && <p role="status" aria-live="polite" className="text-sm leading-relaxed text-foreground/75">{submissionNotice}</p>}
          <p id="enquiry-delivery-note" className="text-xs leading-relaxed text-muted-foreground">
            Your details are placed in an email addressed to info@supremedomotics.in. Nothing is sent until you review and send that email.
          </p>
        </form>
      </div>
    </section>
  )
}
