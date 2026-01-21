import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Align",
  description:
    "Align is a fitness-first community for real connections. Launching soon. Join the waitlist.",
  metadataBase: new URL("https://align.army"),
  openGraph: {
    title: "Align — Launching Soon",
    description:
      "Fitness-first community for real connections. Join the waitlist.",
    url: "https://align.army",
    siteName: "Align",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Align — Launching Soon",
    description:
      "Fitness-first community for real connections. Join the waitlist.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-50 antialiased">
        {children}
      </body>
    </html>
  );
}
