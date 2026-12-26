import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BackToTop } from "../components/hero/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sai Naga Raja Agraharapu | Software Developer",
  description:
    "Software developer in Hyderabad building production automotive software and Java backend projects.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div id="top">{children}</div>
        <BackToTop />
      </body>
    </html>
  );
}
