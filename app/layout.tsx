import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Itu, will you be my Valentine? 💖",
  description:
    "A special Valentine’s question for Itu — cute, playful, and impossible to say no to.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Itu, will you be my Valentine? 💖",
    description:
      "A special Valentine’s question for Itu — cute, playful, and impossible to say no to.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Itu, will you be my Valentine? 💖",
    description:
      "A special Valentine’s question for Itu — cute, playful, and impossible to say no to.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased selection:bg-rose-300/40 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
