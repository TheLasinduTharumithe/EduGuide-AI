import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { FloatingGlow } from "@/components/ui/floating-glow";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans"
});

const display = Manrope({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "EduGuide AI",
  description: "Web-based education counseling chatbot powered by Gemini AI.",
  openGraph: {
    title: "EduGuide AI",
    description: "Web-based education counseling chatbot powered by Gemini AI.",
    type: "website",
    images: [
      {
        url: "/whatsapp-preview.png",
        alt: "EduGuide AI link preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "EduGuide AI",
    description: "Web-based education counseling chatbot powered by Gemini AI.",
    images: ["/whatsapp-preview.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${display.variable} dark`}>
      <body className="text-foreground antialiased">
        <Providers>
          <div className="relative min-h-screen overflow-x-clip">
            <FloatingGlow className="left-[-180px] top-20 h-96 w-96" />
            <FloatingGlow className="right-[-220px] top-64 h-[460px] w-[460px]" />
            <Navbar />
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
