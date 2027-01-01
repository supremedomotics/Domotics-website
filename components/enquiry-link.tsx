"use client"

import { track } from "@vercel/analytics"
import type { ComponentProps } from "react"

type EnquiryLinkProps = ComponentProps<"a"> & {
  placement: string
  eventName?: "enquiry_cta_click" | "showroom_cta_click"
  service?: string
}

export function EnquiryLink({
  placement,
  eventName = "enquiry_cta_click",
  service,
  onClick,
  ...props
}: EnquiryLinkProps) {
  return (
    <a
      {...props}
      onClick={(event) => {
        track(eventName, {
          placement,
          ...(service ? { service_category: service } : {}),
          page_location: window.location.pathname,
        })
        onClick?.(event)
      }}
    />
  )
}
