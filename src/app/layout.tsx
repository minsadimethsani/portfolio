import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Minsadi Methsani Peiris | Portfolio - Software Engineer & Applied AI",
  description:
    "Official portfolio of Minsadi Methsani Peiris, Software Engineer and IT Graduate from Rajarata University of Sri Lanka specializing in Android, React Native, Deep Learning (CNNs), and Full-Stack Engineering.",
  keywords: [
    "Minsadi Methsani",
    "Minsadi Methsani Peiris",
    "Portfolio",
    "Software Engineer",
    "Android Developer",
    "Java",
    "Kotlin",
    "React Native",
    "TensorFlow",
    "Machine Learning",
    "Rajarata University of Sri Lanka",
    "Sri Lanka",
  ],
  authors: [{ name: "Minsadi Methsani Peiris" }],
  creator: "Minsadi Methsani Peiris",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://minsadimethsani.github.io",
    title: "Minsadi Methsani Peiris | Software Engineer & AI Portfolio",
    description:
      "Software Engineer & IT Graduate specializing in Mobile Development, Machine Learning, and Modern Web Engineering.",
    siteName: "Minsadi Methsani Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Minsadi Methsani Peiris | Portfolio",
    description:
      "Software Engineer & IT Graduate specializing in Mobile Development, Machine Learning, and Modern Web Engineering.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
