import type { Metadata } from "next";
import { Geist, Geist_Mono, Righteous, Noto_Sans_SC, Noto_Sans_Khmer } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import banner from "@root/banner.jpg";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const righteous = Righteous({
  weight: "400",
  variable: "--font-righteous",
  subsets: ["latin"],
});

const notoSansKhmer = Noto_Sans_Khmer({
  weight: ["400", "500"],
  variable: "--font-noto-sans-khmer",
  subsets: ["khmer"],
});

const notoSansSC = Noto_Sans_SC({
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZKTH Accounting & Tax Services",
  description:
    "Professional Accounting, Tax, CDC Registration and Business Consulting Services in Cambodia.",
  metadataBase: new URL("https://zkth.com"),
  keywords: [
    "accounting",
    "tax",
    "cambodia",
    "CDC registration",
    "business consulting",
    "tax refund",
    "company dissolution",
  ],
  authors: [{ name: "ZKTH Accounting & Tax Services" }],
  openGraph: {
    title: "ZKTH Accounting & Tax Services",
    description:
      "Professional Accounting, Tax, CDC Registration and Business Consulting Services in Cambodia.",
    type: "website",
    locale: "en_US",
    siteName: "ZKTH Accounting & Tax Services",
    images: [
      {
        url: banner.src,
        width: 1200,
        height: 630,
        alt: "ZKTH Accounting & Tax Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZKTH Accounting & Tax Services",
    description:
      "Professional Accounting, Tax, CDC Registration and Business Consulting Services in Cambodia.",
    images: [banner.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${righteous.variable} ${notoSansKhmer.variable} ${notoSansSC.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                var stored = localStorage.getItem('theme');
                if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            })();
          `,
        }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "ZKTH Accounting & Tax Services",
              description:
                "Professional Accounting, Tax, CDC Registration and Business Consulting Services in Cambodia.",
              url: "https://zkth.com",
              telephone: "+85589528518",
              areaServed: "Cambodia",
              serviceType: [
                "Accounting",
                "Tax Consulting",
                "CDC Registration",
                "Company Dissolution",
                "Business Consulting",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
