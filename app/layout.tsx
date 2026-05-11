import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coding Bootcamp Job Readiness Tracker",
  description: "Track coding bootcamp student job readiness. Assess projects, skills, and predict employment outcomes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="727d6c2c-6d9a-405e-a65f-03077efed512"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
