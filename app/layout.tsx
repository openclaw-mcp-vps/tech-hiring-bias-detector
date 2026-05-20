import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Hiring Bias Detector – Scan Job Descriptions for Unconscious Bias",
  description: "Analyze job postings for gendered language, cultural bias, and exclusionary terms that reduce diverse applicant pools. Built for HR managers and startup founders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fde5631f-dc9b-4726-ba45-c00f3a57b933"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
