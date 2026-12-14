import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Poppins, Playfair_Display } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { QuoteModalProvider } from "@/components/QuoteModalProvider";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-poppins" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], style: ["italic"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: { default: `${site.legalName} | ${site.tagline}`, template: `%s | ${site.name}` },
  description:
    "P&P Prime Exim – India-based exporter of premium spices and agricultural products. Quality turmeric, red chilli, mangoes and more.",
  icons: {
    icon: "/image.png",
    shortcut: "/image.png",
    apple: "/image.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${playfair.variable}`}>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${site.googleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${site.googleAnalyticsId}');
          `}
        </Script>
      </head>
      <body suppressHydrationWarning>
        <QuoteModalProvider>
          <Header />
          <main className="pt-[80px] md:pt-[136px] page-fade">{children}</main>
          <Footer />
        </QuoteModalProvider>
      </body>
    </html>
  );
}
