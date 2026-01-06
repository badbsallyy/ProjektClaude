import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "DealsHub - Die besten Deals & Schnäppchen des Tages",
  description:
    "Entdecke täglich neue Top-Deals mit bis zu 70% Rabatt. Spare Geld bei Elektronik, Mode, Gaming und mehr. Deine Quelle für die besten Online-Schnäppchen.",
  keywords: [
    "Deals",
    "Schnäppchen",
    "Rabatte",
    "Online Shopping",
    "Angebote",
    "Gutscheine",
  ],
  authors: [{ name: "DealsHub Team" }],
  openGraph: {
    title: "DealsHub - Die besten Deals des Tages",
    description: "Entdecke exklusive Angebote und spare bis zu 70%",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
