import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ArchitectProjectEnquiry } from "@/components/architect-project-enquiry"
import { WhatsAppCTA } from "@/components/whatsapp-cta"
import { SITE_URL } from "@/lib/services"

const coordinationTopics = [
  {
    title: "Lighting and control",
    description: "Lighting-control choices affect circuits, luminaire selection, dimming compatibility and keypad locations.",
  },
  {
    title: "Curtains and blinds",
    description: "Motorised shading needs early decisions about pockets, power, clearances and installation access.",
  },
  {
    title: "Home theatre and audio",
    description: "Room dimensions, acoustics, ceiling design and furniture shape speaker, screen and seating decisions.",
  },
  {
    title: "Security and access",
    description: "Camera views, sensor positions, access points and gate interfaces relate to elevations and site planning.",
  },
  {
    title: "Network infrastructure",
    description: "Structured cabling, access-point locations, equipment positions and capacity support connected systems.",
  },
  {
    title: "Equipment locations",
    description: "Racks need considered space, power, ventilation, cable access and room for ongoing maintenance.",
  },
  {
    title: "Control interfaces",
    description: "Keypads and interfaces belong in the interior conversation and should reflect how the homeowner prefers to interact.",
  },
]

const capabilities = [
  {
    title: "Intelligent Lighting & Lighting Control",
    href: "/services/smart-lighting-control",
    description: "We coordinate the lighting-control architecture with the lighting design and electrical strategy, checking the selected fixtures, drivers and control gear together.",
    details: ["KNX, DALI and Casambi planning", "Circuits, loads and dimming compatibility", "Scenes, keypad positions and supported tunable white or Human Centric Lighting"],
  },
  {
    title: "Whole-Home Automation",
    href: "/services/home-automation",
    description: "We define a practical system architecture and control philosophy for the selected technologies, with a clear view of what is centralised, distributed and supported.",
    details: ["Lighting, scenes and motorised shading", "Climate, AV and security integration", "Interfaces shaped around the household and the project"],
  },
  {
    title: "Home Theatre & Audio Visual",
    href: "/services/home-theatre-av",
    description: "We bring room planning, sound, image and control into the same conversation, coordinating the AV design with the architecture and interior brief.",
    details: ["Speaker layouts and Dolby Atmos configurations", "Acoustics, screen and projection positions", "Multi-room audio, equipment and rack planning"],
  },
  {
    title: "Security & Access Control",
    href: "/services/security-access-control",
    description: "We plan security coverage around the property, the people who use it and the architectural conditions that influence device placement.",
    details: ["CCTV views, intrusion detection and access control", "Video door phones, gates and perimeter systems", "Coordination with elevations, landscape and site plans"],
  },
  {
    title: "Networking & Infrastructure",
    href: "/services/networking-infrastructure",
    description: "A considered network plan supports the systems that depend on it and makes equipment, service routes and future access easier to understand.",
    details: ["Structured cabling, topology and Wi-Fi access points", "Switching, routing and equipment-rack layouts", "Network segmentation where appropriate"],
  },
  {
    title: "System Integration",
    href: "/services/system-integration",
    description: "We assess how selected devices and systems can communicate, and define interfaces and feedback around confirmed product capabilities.",
    details: ["KNX, DALI, Casambi, Zigbee and Matter where supported", "Gateways, interfaces and device compatibility", "Unified control and two-way feedback where supported"],
  },
]

const processStages = [
  {
    title: "Discovery & Design Intent",
    description: "We understand the project, architectural vision, homeowner requirements, design language and intended technology experience.",
  },
  {
    title: "Technology Planning",
    description: "We develop an appropriate technology strategy and identify infrastructure needs, control philosophy and system architecture.",
  },
  {
    title: "Design Coordination",
    description: "We coordinate with the design team, electrical consultants and relevant contractors across layouts, schedules, interfaces and provisions.",
  },
  {
    title: "Installation & Integration",
    description: "We coordinate installation, equipment deployment, wiring, configuration, programming and integration to the agreed project scope.",
  },
  {
    title: "Commissioning & Handover",
    description: "We test supported functions, coordinate handover and provide the relevant documentation and user guidance for the agreed scope.",
  },
]

const deliverables = [
  "Technology and system architecture overview",
  "Lighting-control philosophy",
  "Lighting circuit and control schedules",
  "Keypad and interface schedules",
  "Curtain and blind automation provisions",
  "AV and speaker layout drawings",
  "CCTV and security layouts",
  "Network topology diagrams",
  "Equipment rack layouts",
  "Equipment schedules",
  "Integration and interface matrices",
  "Commissioning and handover documentation",
]

const collaborators = [
  {
    title: "Architects",
    description: "Contribute to technology planning, ceiling coordination, equipment locations and infrastructure provisions while keeping the architectural intent central.",
  },
  {
    title: "Interior Designers",
    description: "Coordinate interfaces, keypads, speakers, displays, curtains and equipment with materials, finishes, furniture and spatial aesthetics.",
  },
  {
    title: "Lighting Designers",
    description: "Align lighting-control architecture, dimming compatibility, DALI grouping, Casambi planning, scenes and user control with the lighting concept.",
  },
  {
    title: "Developers & Project Consultants",
    description: "Support system planning, standardisation opportunities, infrastructure coordination, project documentation and commissioning for residential and hospitality projects.",
  },
]

const designPrinciples = [
  "Technology should respect the architectural vision.",
  "Interfaces should be considered as part of the interior language.",
  "Equipment locations should be planned, not improvised.",
  "Infrastructure should allow future servicing and maintenance.",
  "Systems should work together where supported and verified.",
  "Reliability, maintainability and intuitive use matter as much as appearance.",
]

function Breadcrumbs() {
  return (
    <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground">
      <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
      <span aria-hidden="true" className="px-3">/</span>
      <span aria-current="page" className="text-foreground">Architects &amp; Designers</span>
    </nav>
  )
}

function CoordinationSection() {
  return (
    <section className="bg-background px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone">Considered from the beginning</p>
          <h2 className="max-w-xl font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight text-foreground md:text-5xl">
            Better outcomes begin with early coordination.
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
            Technology decisions touch the architecture, interiors and construction sequence. Bringing them into the design process early helps the project team resolve dependencies in context instead of treating them as last-minute additions.
          </p>
        </div>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {coordinationTopics.map((topic) => (
            <article key={topic.title} className="border-t border-foreground/15 py-5">
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-medium text-foreground">{topic.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{topic.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CapabilitiesSection() {
  return (
    <section id="capabilities" className="bg-cream/60 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone">Where we contribute</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight text-foreground md:text-5xl">
            Technology expertise, aligned with design intent.
          </h2>
        </div>
        <div className="grid gap-x-12 md:grid-cols-2">
          {capabilities.map((capability) => (
            <article key={capability.title} className="border-t border-foreground/15 py-7 lg:py-8">
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-medium leading-snug text-foreground">{capability.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{capability.description}</p>
              <ul className="mt-5 space-y-2">
                {capability.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/75">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-stone" />
                    {detail}
                  </li>
                ))}
              </ul>
              <Link href={capability.href} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone">
                Explore {capability.title} <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Protocols, gateways and device functions are assessed against the selected products and project requirements. Zigbee, Matter and two-way feedback are included only where the relevant devices and interfaces support them.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          For outdoor lighting, gates, pools and estate systems, explore <Link href="/services/outdoor-automation" className="font-medium text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground">Outdoor &amp; Estate Automation</Link>.
        </p>
      </div>
    </section>
  )
}

function CollaborationProcess() {
  return (
    <section className="bg-background px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone">How we collaborate</p>
            <h2 className="max-w-2xl font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight text-foreground md:text-5xl">
              A coordinated process from concept to commissioning.
            </h2>
          </div>
          <p className="max-w-xl leading-relaxed text-muted-foreground md:justify-self-end">
            We work alongside the appointed design and construction professionals. Responsibilities, interfaces and deliverables are agreed for each project scope.
          </p>
        </div>
        <ol className="mt-12 grid border-t border-foreground/15 sm:grid-cols-2 lg:grid-cols-5">
          {processStages.map((stage, index) => (
            <li key={stage.title} className="border-b border-foreground/15 py-6 pr-6 sm:min-h-64 sm:border-b-0 sm:border-r sm:py-8 sm:pl-6 first:pl-0 last:border-r-0">
              <span className="text-xs tracking-[0.2em] text-stone">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-[family-name:var(--font-playfair)] text-xl font-medium leading-snug text-foreground">{stage.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 border-l border-stone pl-5 text-sm leading-relaxed text-muted-foreground">
          Design coordination can include lighting and control schedules, keypad and interface locations, curtain motor and power provisions, speaker and AV layouts, camera and sensor positions, network topology, equipment-rack planning, power and infrastructure requirements.
        </div>
      </div>
    </section>
  )
}

function IllustrativeCoordinationSheet() {
  return (
    <figure className="border border-foreground/15 bg-background p-5 shadow-sm sm:p-7">
      <div className="flex items-center justify-between gap-4 border-b border-foreground/10 pb-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-stone">Coordination overview</p>
          <p className="mt-1 text-xs text-muted-foreground">Illustrative only · not a project drawing</p>
        </div>
        <span className="border border-foreground/15 px-2 py-1 font-mono text-[10px] tracking-wider text-muted-foreground">CONCEPT</span>
      </div>
      <div className="my-5 grid min-h-56 grid-cols-[1.2fr_0.8fr] grid-rows-2 border border-foreground/40 sm:min-h-64">
        <div className="relative row-span-2 border-r border-foreground/35 p-3 sm:p-4">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Living / dining</span>
          <span aria-hidden="true" className="absolute left-1/4 top-1/3 size-2 rounded-full border border-stone" />
          <span aria-hidden="true" className="absolute left-2/3 top-1/3 size-2 rounded-full border border-stone" />
          <span aria-hidden="true" className="absolute left-1/2 top-2/3 size-2 rounded-full border border-stone" />
          <span className="absolute bottom-3 right-3 border border-foreground/20 bg-background px-2 py-1 font-mono text-[9px] text-muted-foreground">L · AV</span>
        </div>
        <div className="relative border-b border-foreground/35 p-3 sm:p-4">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Kitchen</span>
          <span aria-hidden="true" className="absolute bottom-1/3 left-1/2 size-2 rounded-full border border-stone" />
          <span className="absolute bottom-3 right-3 font-mono text-[9px] text-muted-foreground">L · DATA</span>
        </div>
        <div className="relative p-3 sm:p-4">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Entry</span>
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-2 rounded-full border border-stone" />
          <span className="absolute bottom-3 right-3 font-mono text-[9px] text-muted-foreground">SEC · CONTROL</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
        <span>L Lighting point</span>
        <span>AV Audio visual</span>
        <span>SEC Security</span>
        <span>DATA Network</span>
      </div>
      <figcaption className="mt-5 border-t border-foreground/10 pt-4 text-xs leading-relaxed text-muted-foreground">
        Conceptual visual for explanation only. It does not represent an approved Supreme Domotics project plan or a construction document.
      </figcaption>
    </figure>
  )
}

function DeliverablesSection() {
  return (
    <section className="bg-cream/60 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone">Design coordination deliverables</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight text-foreground md:text-5xl">
            Technical clarity for better project coordination.
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
            Depending on the agreed scope and design stage, Supreme Domotics may prepare or contribute to planning drawings, schedules and system documentation that help the project team coordinate decisions.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Specific deliverables, review responsibilities and issue status are agreed with the appointed project professionals.
          </p>
          <div className="mt-8">
            <IllustrativeCoordinationSheet />
          </div>
        </div>
        <ul className="grid content-start gap-x-8 sm:grid-cols-2">
          {deliverables.map((deliverable) => (
            <li key={deliverable} className="border-t border-foreground/15 py-4 font-[family-name:var(--font-playfair)] text-lg font-medium leading-snug text-foreground">
              {deliverable}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProfessionalCollaboration() {
  return (
    <section className="bg-background px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone">Working with different design professionals</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight text-foreground md:text-5xl">
            One coordinated technology partner across disciplines.
          </h2>
        </div>
        <div className="grid gap-x-12 sm:grid-cols-2">
          {collaborators.map((collaborator) => (
            <article key={collaborator.title} className="border-t border-foreground/15 py-7">
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-medium text-foreground">{collaborator.title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{collaborator.description}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl border-l border-stone pl-5 text-sm leading-relaxed text-muted-foreground">
          Supreme Domotics is a specialist technology partner. We work alongside the appointed architect, consultant, electrical contractor and interior designer; we do not replace their professional roles.
        </p>
      </div>
    </section>
  )
}

function DesignPrinciples() {
  return (
    <section className="bg-foreground px-6 py-20 text-background lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-background/55">Technology without architectural compromise</p>
          <h2 className="max-w-xl font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight md:text-5xl">
            Integrated thoughtfully. Experienced naturally.
          </h2>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {designPrinciples.map((principle) => (
            <li key={principle} className="border-t border-background/20 py-5 text-base leading-relaxed text-background/80">
              {principle}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectExperience() {
  return (
    <section className="bg-background px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <figure className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src="/images/project-lighting.png"
            alt="Arched wall recess with concealed lighting and pendant fitting at Mewar Kothi Residence"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <figcaption className="absolute bottom-4 left-4 bg-background/90 px-3 py-2 text-xs text-foreground backdrop-blur-sm">
            Mewar Kothi Residence · Indore
          </figcaption>
        </figure>
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone">Project experience</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight text-foreground md:text-5xl">
            Mewar Kothi Residence, Indore.
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            The residence demonstrates lighting-control integration within a broader residential technology environment. Supreme Domotics delivered a 110-node Casambi lighting installation; Casambi did not control every system in the property.
          </p>
          <dl className="mt-8 divide-y divide-foreground/10 border-y border-foreground/10">
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="text-sm text-muted-foreground">Lighting installation</dt>
              <dd className="text-sm font-medium text-foreground">110 Casambi nodes</dd>
            </div>
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="text-sm text-muted-foreground">Portfolio</dt>
              <dd className="text-sm font-medium text-foreground">Casambi Global Project Portfolio</dd>
            </div>
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="text-sm text-muted-foreground">Commission partner</dt>
              <dd className="text-sm font-medium text-foreground">Casambi Commission Partner — Supreme Domotics</dd>
            </div>
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="text-sm text-muted-foreground">Architecture &amp; interior design</dt>
              <dd className="text-sm font-medium text-foreground">Innerspacegroup</dd>
            </div>
          </dl>
          <Link href="/case-study/luxury-residence-indore" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone">
            Explore the Mewar Kothi case study <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function ClosingInvitation() {
  return (
    <section className="bg-cream/60 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-9 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-stone">Let&apos;s work together</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight text-foreground md:text-5xl">
            Have a project in development?
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            Bring Supreme Domotics into the conversation early. Let&apos;s coordinate the technology, infrastructure and control systems around your design intent.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <Link href="/#contact-form" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.02]">
            Discuss Your Project <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/#showroom" className="inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/25 px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background">
            Visit Our Experience Centre
          </Link>
        </div>
      </div>
    </section>
  )
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Supreme Domotics",
      url: SITE_URL,
    },
    {
      "@type": "Service",
      name: "Architectural Technology Design & Integration",
      serviceType: "Residential technology planning, design coordination and integration",
      description: "Supreme Domotics collaborates with architects, interior designers and lighting designers to plan and integrate smart lighting, home automation, AV, security and residential technology infrastructure.",
      url: `${SITE_URL}/architects-designers`,
      provider: { "@type": "Organization", name: "Supreme Domotics", url: SITE_URL },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Architects & Interior Designers", item: `${SITE_URL}/architects-designers` },
      ],
    },
  ],
}

export function ArchitectsDesignersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main>
        <Header solidBackground />
        <section className="bg-background px-6 pb-16 pt-28 lg:px-8 lg:pb-24 lg:pt-36">
          <div className="mx-auto max-w-7xl">
            <Breadcrumbs />
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
              <div className="max-w-2xl">
                <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone">For architects &amp; interior designers</p>
                <h1 className="font-[family-name:var(--font-playfair)] text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance md:text-6xl lg:text-7xl">
                  Technology that belongs in the architecture.
                </h1>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  We collaborate with architects, interior designers and lighting designers to thoughtfully integrate technology into the spaces they create — aligning automation, lighting, audio visual, security and infrastructure with architectural intent.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link href="#architect-enquiry" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.02]">
                    Discuss a Project <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <Link href="#capabilities" className="inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/20 px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5">
                    Explore Our Capabilities
                  </Link>
                </div>
              </div>
              <figure className="relative aspect-[4/5] overflow-hidden bg-muted lg:aspect-[5/6]">
                <Image
                  src="/images/project-living.png"
                  alt="Double-height living room at Mewar Kothi Residence with floor-to-ceiling glazing and pendant lighting"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 bg-background/90 px-3 py-2 text-xs text-foreground backdrop-blur-sm">
                  Mewar Kothi Residence · Indore
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <CoordinationSection />
        <CapabilitiesSection />
        <CollaborationProcess />
        <DeliverablesSection />
        <ProfessionalCollaboration />
        <DesignPrinciples />
        <ProjectExperience />
        <ClosingInvitation />
        <ArchitectProjectEnquiry />
        <Footer />
        <WhatsAppCTA />
      </main>
    </>
  )
}
