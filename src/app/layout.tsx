import type { Metadata } from "next";
import { headers } from "next/headers";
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

const APP_TITLE = "EduGuide AI";
const APP_DESCRIPTION = "Web-based education counseling chatbot powered by Gemini AI.";
const WHATSAPP_PREVIEW_PATH = "/whatsapp-preview.png";

function getOriginFromHeaders(headerList: Headers) {
  const forwardedProto = headerList.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const forwardedHost = headerList.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = headerList.get("host")?.split(",")[0]?.trim();
  const protocol = forwardedProto || "https";
  const hostname = forwardedHost || host;

  if (!hostname) {
    return "https://edu-guide-ai-gamma.vercel.app";
  }

  return `${protocol}://${hostname}`;
}

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const origin = getOriginFromHeaders(headerList);

  return {
    metadataBase: new URL(origin),
    title: APP_TITLE,
    description: APP_DESCRIPTION,
    openGraph: {
      title: APP_TITLE,
      description: APP_DESCRIPTION,
      type: "website",
      url: origin,
      images: [
        {
          url: WHATSAPP_PREVIEW_PATH,
          alt: "EduGuide AI WhatsApp preview"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: APP_TITLE,
      description: APP_DESCRIPTION,
      images: [WHATSAPP_PREVIEW_PATH]
    }
  };
}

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
