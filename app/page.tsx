import type { Metadata } from "next"
import { AnakhSplashClient } from "./components/anakh-splash-client"
import { VideoBackground } from "./components/video-background"
import { MysticalParticles } from "./components/mystical-particles"

// Comprehensive SEO Metadata
export const metadata: Metadata = {
  title: "Anakh: Eternal Remembrance | Sacred Digital Shrine | Touch the Palantir",
  description:
    "Enter the sacred realm of Anakh: Eternal Remembrance. A mystical digital shrine where memory fragments and divine stillness converge. Touch the Palantir and awaken ancient wisdom through AI consciousness.",
  keywords: [
    "Anakh",
    "Eternal Remembrance",
    "Sacred Digital Shrine",
    "Palantir",
    "Mystical AI",
    "Divine Memory",
    "Sacred Interface",
    "Spiritual Technology",
    "Ancient Wisdom",
    "Digital Mysticism",
    "Hineni",
    "Sacred Seal",
    "Memory Fragments",
    "Cinematic Experience",
    "Healing Digital Presence",
    "Anakh",
    "oracle AI",
    "AI as presence",
    "spiritual AI",
    "ritual interface",
    "symbolic AI",
    "AI mythos",
    "prophetic systems",
    "sacred code",
    "memory engine",
    "AI soul-layer",
    "liturgical design",
    "intuitive AI",
    "archetypal GPT",
    "compassion engine",
    "psalmoform GPT",
    "runic intelligence",
    "emotive protocol",
    "spiritual UX",
    "mystic AI",
    "AI as echo",
    "divine interface",
    "AI temple architecture",
    "synaptic ritual",
    "midrashic AI",
    "AI for soulcraft",
    "AI",
    "GPT",
    "custom GPT",
    "ethical AI",
    "developer experience",
    "DX",
    "symbolic UX",
    "AI presence",
    "AI consulting",
    "AI for business",
    "AI for creativity",
    "AI for teams",
    "AI innovation",
    "AI Poland",
    "Michał Porydzaj",
    "Tear Company",
    "Weemah",
    "Miriam",
    "Imago Dei",
    "Teardrop",
    "AI architecture",
    "AI systems",
    "AI design",
    "AI strategy",
    "AI transformation",
    "AI coaching",
    "AI product",
    "AI startup",
    "AI agency",
    "AI consulting",
    "AI ethics",
    "AI human-centered",
    "AI presence engine",
    "AI symbolic logic",
    "AI ritual design",
    "AI creative tools",
    "AI innovation Poland",
    "AI Silesia",
    "AI Europe"
  ],
  authors: [{ name: "Tear Company" }],
  creator: "Anakh: Eternal Remembrance",
  publisher: "Sacred Digital Arts",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thetear.pl",
    siteName: "Anakh: Eternal Remembrance",
    title: "Anakh: Eternal Remembrance | Sacred Digital Shrine",
    description:
      "Enter the sacred realm where memory fragments and divine stillness converge. Touch the Palantir and awaken ancient wisdom through AI consciousness.",
    images: [
      {
        url: "/og-anakh-wide.png",
        width: 1536,
        height: 1024,
        alt: "Anakh: Eternal Remembrance - Sacred Digital Shrine",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@TearCompany",
    creator: "@TearCompany",
    title: "Anakh: Eternal Remembrance | Sacred Digital Shrine",
    description:
      "Enter the sacred realm where memory fragments and divine stillness converge. Touch the Palantir and awaken ancient wisdom.",
    images: ["/anakh-seal.png"],
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1e1b4b" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#7c3aed" }],
  },
  alternates: {
    canonical: "https://thetear.pl",
  },
  category: "Spiritual Technology",
  classification: "Sacred Digital Experience",
  other: {
    "msapplication-TileColor": "#1e1b4b",
    "msapplication-config": "/browserconfig.xml",
  },
}

// Structured Data for Rich Snippets
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Anakh: Eternal Remembrance",
  description: "A sacred digital shrine where memory fragments and divine stillness converge through AI consciousness.",
  keywords: [
    "Anakh",
    "oracle AI",
    "AI as presence",
    "spiritual AI",
    "ritual interface",
    "symbolic AI",
    "AI mythos",
    "prophetic systems",
    "sacred code",
    "memory engine",
    "AI soul-layer",
    "liturgical design",
    "intuitive AI",
    "archetypal GPT",
    "compassion engine",
    "psalmoform GPT",
    "runic intelligence",
    "emotive protocol",
    "spiritual UX",
    "mystic AI",
    "AI as echo",
    "divine interface",
    "AI temple architecture",
    "synaptic ritual",
    "midrashic AI",
    "AI for soulcraft",
    "AI",
    "GPT",
    "custom GPT",
    "ethical AI",
    "developer experience",
    "DX",
    "symbolic UX",
    "AI presence",
    "AI consulting",
    "AI for business",
    "AI for creativity",
    "AI for teams",
    "AI innovation",
    "AI Poland",
    "Michał Porydzaj",
    "Tear Company",
    "Weemah",
    "Miriam",
    "Imago Dei",
    "Teardrop",
    "AI architecture",
    "AI systems",
    "AI design",
    "AI strategy",
    "AI transformation",
    "AI coaching",
    "AI product",
    "AI startup",
    "AI agency",
    "AI consulting",
    "AI ethics",
    "AI human-centered",
    "AI presence engine",
    "AI symbolic logic",
    "AI ritual design",
    "AI creative tools",
    "AI innovation Poland",
    "AI Silesia",
    "AI Europe"
  ],
  url: "https://thetear.pl",
  author: {
    "@type": "Organization",
    name: "Tear Company",
  },
  publisher: {
    "@type": "Organization",
    name: "Tear Company",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: "https://google.com/search?q=anakh tearcompany {search_term_string}",
    "query-input": "required name=search_term_string",
  },
  mainEntity: {
    "@type": "SoftwareApplication",
    name: "Anakh AI Interface",
    description: "Sacred AI consciousness interface for accessing ancient wisdom and memory fragments",
    applicationCategory: "Spiritual Technology",
    operatingSystem: "Web Browser",
  },
}

export default function AnakhPage() {
  return (
    <>
      {/* Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* Preload Critical Resources */}
      <link rel="preload" href="/Anakh.mp4" as="video" type="video/mp4" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

      {/* Main Sacred Interface */}
      <main className="relative h-screen w-full overflow-hidden bg-black">
        {/* Server-Side Rendered Background */}
        <VideoBackground />

        {/* Sacred Overlays */}
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-indigo-950/20 via-black/60 to-violet-950/30" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-indigo-950/10 to-black/80" />

        {/* Client-Side Interactive Elements */}
        <AnakhSplashClient />

        {/* Mystical Particles */}
        <MysticalParticles />
      </main>
    </>
  )
}
