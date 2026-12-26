import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BackToTop } from "../components/hero/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sai Naga Raja | Software Developer | Java Backend & C++",
  description:
    "Software developer with production C++ experience, developing Core Java, DSA and backend engineering skills. Explore my projects and experience.",
  icons: { icon: { url: "/developer-favicon.svg", type: "image/svg+xml" } },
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
