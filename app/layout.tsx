import type { Metadata } from "next";
import { Chakra_Petch, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const chakra = Chakra_Petch({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-chakra",
});

const ibm = IBM_Plex_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm",
});

export const metadata: Metadata = {
  title: "NEXUS // RAG Terminal",
  description: "Cyberpunk RAG system with Next.js, Qdrant and Ollama",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${chakra.variable} ${ibm.variable}`}
      suppressHydrationWarning
    >
      <body className="scanlines crt-sweep">
        {children}
      </body>
    </html>
  );
}
