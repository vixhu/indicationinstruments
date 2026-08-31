import type { Metadata } from "next";
import { Funnel_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Indication Instruments",
  description: "Full Lab Automation You Can Afford",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${funnelSans.variable} h-full antialiased`}
    >
      <head>
        <link href="/assets/css/indication.shared.e4311248f.min.css" rel="stylesheet" type="text/css" />
        <link href="/assets/indication/favicon.webp" rel="shortcut icon" type="image/x-icon" />
        <link rel="preconnect" href="https://www.smartsuppchat.com" />
        <link rel="preconnect" href="https://boot.smartsupp.com" />
        <link rel="preconnect" href="https://widget-assets.smartsuppcdn.com" />
        <link rel="dns-prefetch" href="https://www.smartsuppchat.com" />
        <link rel="preload" as="script" href="https://www.smartsuppchat.com/loader.js" />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <FloatingWhatsApp />
        <Footer />
        <Script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js" strategy="beforeInteractive" />
        <Script src="/js/indication.schunk.36b8fb49256177c8.js" />
        <Script src="/js/indication.schunk.6464d1ab52d65e2a.js" />
        <Script src="/js/indication.schunk.82b4eb44cf823282.js" />
        <Script src="/js/indication.dd6ffa44.a08cfb08bac74cd0.js" />
        <Script src="https://cdn.prod.website-files.com/gsap/3.15.0/gsap.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.prod.website-files.com/gsap/3.15.0/ScrollTrigger.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.prod.website-files.com/gsap/3.15.0/SplitText.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/lenis@1.3.1/dist/lenis.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js" strategy="beforeInteractive" />
        <Script src="https://rm8grw.csb.app/text-animation3.js" />
        <Script src="/assets/js/custom-animations.js" strategy="afterInteractive" />
        <Script id="smartsupp-config" strategy="beforeInteractive">
          {`
            window._smartsupp = window._smartsupp || {};
            window._smartsupp.key = '86cb7a57c6f98b1850e4f40c817d98d2083ffcfd';
            window._smartsupp.offsetX = 16;
            window._smartsupp.offsetY = 16;
            window.smartsupp = window.smartsupp || function () { window.smartsupp._.push(arguments); };
            window.smartsupp._ = window.smartsupp._ || [];
          `}
        </Script>
        <Script
          src="https://www.smartsuppchat.com/loader.js"
          strategy="beforeInteractive"
        />
        <noscript>Powered by <a href="https://www.smartsupp.com" target="_blank" rel="noopener noreferrer">Smartsupp</a></noscript>
      </body>
    </html>
  );
}
