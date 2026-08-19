import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RAG system",
  description: "RAG system with Next.js and qdrant and ollama",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
