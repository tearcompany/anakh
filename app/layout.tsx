import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://anakh-eternal.vercel.app"),
  title: {
    default: "Anakh: Eternal Remembrance | Sacred Digital Shrine",
    template: "%s | Anakh: Eternal Remembrance",
  },
  description:
    "Enter the sacred realm of Anakh: Eternal Remembrance. A mystical digital shrine where memory fragments and divine stillness converge through AI consciousness.",
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        {/* Additional SEO Meta Tags */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Anakh" />

        {/* Preload Critical Fonts */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@300;400;500;600&family=EB+Garamond:wght@300;400;500&display=swap"
          as="style"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Cinzel:wght@300;400;500;600&family=EB+Garamond:wght@300;400;500&display=swap"
          />
        </noscript>

        {/* Handle Font Loading */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@300;400;500;600&family=EB+Garamond:wght@300;400;500&display=swap';
                document.head.appendChild(link);
              })();
            `,
          }}
        />

        {/* Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
      </head>
      <body className="h-full bg-black antialiased">{children}</body>
    </html>
  )
}
