"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { track } from "@vercel/analytics"
import { EnquiryLink } from "@/components/enquiry-link"
import { getPageEnquiryHref } from "@/lib/enquiry"

const navLinks = [
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Services", href: "/services" },
  { label: "Experience", href: "/#experience" },
  { label: "Showroom", href: "/#showroom" },
  { label: "Audio Visual", href: "/services/home-theatre-av" },
  { label: "Security", href: "/services/security-access-control" },
  { label: "Contact", href: "/#contact-form" },
]

export function Header({ solidBackground = false }: { solidBackground?: boolean }) {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const currentNavLinks = navLinks.map((link) => link.label === "Contact"
    ? { ...link, href: getPageEnquiryHref(pathname, "header_navigation") }
    : link)
  const headerEnquiryHref = getPageEnquiryHref(pathname, "header_cta")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={solidBackground ? { y: 0 } : { y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled || solidBackground
            ? "bg-background/90 backdrop-blur-md shadow-sm"
            : "bg-transparent"
          }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <a href="/" className="flex shrink-0 items-center gap-2">
              <span className="font-(family-name:--font-playfair) text-xl font-semibold tracking-tight text-foreground">
                Supreme Domotics
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-4 whitespace-nowrap">
              {currentNavLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      if (link.href === "/#showroom") track("showroom_cta_click", { placement: "header_navigation", page_location: window.location.pathname })
                      if (link.label === "Contact") track("enquiry_cta_click", { placement: "header_navigation", page_location: window.location.pathname })
                    }}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </a>
              ))}
            </nav>

            <div className="hidden lg:block">
              <EnquiryLink
                href={headerEnquiryHref}
                placement="header_cta"
                className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-all duration-300 hover:bg-foreground/90 hover:scale-105"
              >
                Request a Private Consultation
              </EnquiryLink>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-foreground"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background lg:hidden"
          >
            <div className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="font-(family-name:--font-playfair) text-xl font-semibold tracking-tight text-foreground">
                  Supreme Domotics
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-foreground"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex flex-col items-center justify-center flex-1 gap-8">
                {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => {
                        if (link.href === "/#showroom") track("showroom_cta_click", { placement: "mobile_header_navigation", page_location: window.location.pathname })
                        if (link.label === "Contact") track("enquiry_cta_click", { placement: "mobile_header_navigation", page_location: window.location.pathname })
                        setIsMobileMenuOpen(false)
                      }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-2xl font-medium text-foreground hover:text-muted-foreground transition-colors"
                    >
                      {link.label}
                    </motion.a>
                ))}
                <EnquiryLink
                  href={getPageEnquiryHref(pathname, "mobile_header_cta")}
                  placement="mobile_header_cta"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-foreground px-8 py-3 text-lg font-medium text-background"
                >
                  Request a Private Consultation
                </EnquiryLink>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
