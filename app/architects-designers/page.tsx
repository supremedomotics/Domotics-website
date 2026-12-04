import type { Metadata } from "next"
import { ArchitectsDesignersPage } from "@/components/architects-designers-page"
import { SITE_URL } from "@/lib/services"

const title = "Architects & Interior Designers | Supreme Domotics"
const description = "Supreme Domotics collaborates with architects, interior designers and lighting designers to plan and integrate smart lighting, home automation, AV, security and residential technology infrastructure."
const canonical = `${SITE_URL}/architects-designers`
const socialImage = `${SITE_URL}/images/project-living.png`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    type: "website",
    images: [{ url: socialImage, alt: "Double-height living room at Mewar Kothi Residence, Indore" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
}

export default function ArchitectsDesignersRoute() {
  return <ArchitectsDesignersPage />
}
