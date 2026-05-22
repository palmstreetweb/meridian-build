import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "./globals.css";
import { siteContent } from "../lib/content";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const siteUrl = "https://psw-template-meridian-build.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteContent.brand.name} | ${siteContent.brand.tagline}`,
    template: `%s | ${siteContent.brand.name}`,
  },
  description: siteContent.brand.tagline,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteContent.brand.name,
    description: siteContent.brand.tagline,
    url: siteUrl,
    siteName: siteContent.brand.name,
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: `${siteContent.brand.name} - ${siteContent.brand.tagline}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.brand.name,
    description: siteContent.brand.tagline,
    images: ["/api/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured data objects
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GeneralContractor",
        "@id": `${siteUrl}/#contractor`,
        "name": siteContent.brand.name,
        "image": `${siteUrl}/api/og`,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "123 Demo Street",
          "addressLocality": "New York",
          "addressRegion": "NY",
          "postalCode": "12345",
          "addressCountry": "US"
        },
        "telephone": siteContent.contact.phone,
        "email": siteContent.contact.email,
        "url": siteUrl,
        "priceRange": "$$$$"
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        "name": siteContent.brand.name,
        "url": siteUrl,
        "logo": `${siteUrl}/icon`,
        "sameAs": [
          "https://instagram.com",
          "https://youtube.com",
          "https://facebook.com"
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        "url": siteUrl,
        "name": siteContent.brand.name,
        "publisher": {
          "@id": `${siteUrl}/#organization`
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${archivo.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-ink text-white selection:bg-blue selection:text-white">
        {children}
      </body>
    </html>
  );
}
