"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { useEffect, useState } from "react"
import { track } from "@vercel/analytics"
import { usePathname } from "next/navigation"

const serviceLabels: Record<string, string> = {
  "/services/smart-lighting-control": "smart lighting and lighting control",
  "/services/home-automation": "whole-home automation",
  "/services/home-theatre-av": "home theatre and audio visual",
  "/services/security-access-control": "security and access control",
  "/services/networking-infrastructure": "networking and infrastructure",
  "/services/system-integration": "system integration",
  "/services/outdoor-automation": "outdoor and estate automation",
}

export function WhatsAppCTA() {
  const [isHovered, setIsHovered] = useState(false)
  const pathname = usePathname()
  const [urlContext, setUrlContext] = useState<{ service?: string; project: boolean }>({ project: false })
  const whatsappNumber = "919987796163"

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const serviceSlug = params.get("service")
    const service = serviceSlug
      ? Object.entries(serviceLabels).find(([route]) => route.endsWith(`/${serviceSlug}`))?.[1]
      : undefined

    setUrlContext({ service, project: params.get("project") === "mewar-kothi" })
  }, [])

  const service = serviceLabels[pathname] ?? urlContext.service
  const isMewarContext = pathname === "/case-study/luxury-residence-indore" || urlContext.project
  const projectContext = isMewarContext ? " after reading about Mewar Kothi Residence" : ""
  const serviceContext = service ? ` about ${service}` : ""
  const whatsappMessage = `Hello Supreme Domotics, I would like to discuss a smart-home technology project${serviceContext}${projectContext}. Please get in touch with me.`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <motion.a
      href={whatsappUrl}
      onClick={() => track("whatsapp_click", { source: "floating_contact", page_location: pathname, ...(service ? { service_category: service } : {}) })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="fixed bottom-4 right-2 z-50 flex items-center gap-3 sm:bottom-8 sm:right-8"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.4 }}
    >
      <motion.div
        animate={isHovered ? { x: -10 } : { x: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-full shadow-lg px-5 py-3 hidden sm:block"
      >
        <span className="text-sm font-medium text-gray-800">Chat with us</span>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-2.5 shadow-lg cursor-pointer transition-colors sm:p-4"
      >
        <MessageCircle className="size-5 sm:size-6" />
      </motion.div>
    </motion.a>
  )
}
