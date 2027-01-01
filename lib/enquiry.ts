export type EnquiryLinkContext = {
  service?: string
  project?: string
  audience?: string
  source?: string
  page?: string
}

export function getEnquiryHref(context: EnquiryLinkContext = {}) {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(context)) {
    if (value) params.set(key, value)
  }

  return `/?${params.toString()}#contact-form`
}

export function getPageEnquiryHref(page: string, source: string) {
  const service = page.match(/^\/services\/([^/]+)\/?$/)?.[1]
  const project = page === "/case-study/luxury-residence-indore" ? "mewar-kothi" : undefined

  return getEnquiryHref({ service, project, source, page })
}
