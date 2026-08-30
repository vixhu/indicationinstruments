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
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <FloatingWhatsApp />
        <Footer />
        <Script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js" strategy="beforeInteractive" />
        <Script src="https://cdn.prod.website-files.com/68e8e0e331c43752caa6f5a4/js/trilo-bio.schunk.36b8fb49256177c8.js" />
        <Script src="https://cdn.prod.website-files.com/68e8e0e331c43752caa6f5a4/js/trilo-bio.schunk.6464d1ab52d65e2a.js" />
        <Script src="https://cdn.prod.website-files.com/68e8e0e331c43752caa6f5a4/js/trilo-bio.schunk.82b4eb44cf823282.js" />
        <Script src="https://cdn.prod.website-files.com/68e8e0e331c43752caa6f5a4/js/trilo-bio.dd6ffa44.a08cfb08bac74cd0.js" />
        <Script src="https://cdn.prod.website-files.com/gsap/3.15.0/gsap.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.prod.website-files.com/gsap/3.15.0/ScrollTrigger.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.prod.website-files.com/gsap/3.15.0/SplitText.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/lenis@1.3.1/dist/lenis.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js" strategy="beforeInteractive" />
        <Script src="https://rm8grw.csb.app/text-animation3.js" />
        <Script src="/assets/js/custom-animations.js" strategy="afterInteractive" />
        {/* Smartsupp Live Chat script */}
        <Script id="smartsupp-script" strategy="afterInteractive">
          {`
            var _smartsupp = _smartsupp || {};
            _smartsupp.key = '86cb7a57c6f98b1850e4f40c817d98d2083ffcfd';
            _smartsupp.offsetX = 16;
            _smartsupp.offsetY = 16;
            window.smartsupp||(function(d) {
              var s,c,o=smartsupp=function(){ o._.push(arguments)};o._=[];
              s=d.getElementsByTagName('script')[0];c=d.createElement('script');
              c.type='text/javascript';c.charset='utf-8';c.async=true;
              c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);
            })(document);
          `}
        </Script>
        <noscript>Powered by <a href="https://www.smartsupp.com" target="_blank" rel="noopener noreferrer">Smartsupp</a></noscript>
      </body>
    </html>
  );
}
