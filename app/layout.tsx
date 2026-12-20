import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.abumilo.name.ng"),
  title: {
    default: "Abumilo | Bespoke websites, maintenance and security",
    template: "%s | Abumilo",
  },
  description:
    "Private digital experiences for people and businesses that value excellence, reliability and security. Bespoke website design, ongoing maintenance and security-conscious web development.",
  robots: { index: true, follow: true },
};

/**
 * Applies the stored theme before first paint so the page never flashes.
 * Stage 6 note: this inline script gets a CSP nonce, or we switch to a
 * hash-based policy for statically rendered routes.
 */
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var e=document.documentElement;if(s==='light'){e.classList.add('light')}else{e.classList.remove('light')}}catch(_){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.mask-inner,.rise-inner,.hero-line-inner{transform:none!important;animation:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
