import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kartikeya Joshi | Portfolio",
  description:
    "Portfolio of Kartikeya Joshi — Full-Stack SaaS Developer building multi-tenant products, cloud platforms, and production-grade web apps.",
  keywords: [
    "Kartikeya Joshi",
    "Full-Stack",
    "SaaS",
    "Next.js",
    "FastAPI",
    "AWS",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased font-body min-h-screen bg-bg-primary text-text-primary selection:bg-accent-green-light selection:text-accent-green transition-colors duration-300">
        <ThemeProvider>
          <div className="relative flex h-dvh max-h-dvh flex-col overflow-hidden">
            <Navbar />
            <main className="flex min-h-0 flex-1 flex-col">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
