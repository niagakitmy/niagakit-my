import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NiagaKit MY — Simple Business Management",
  description: "Manage sales, stock, expenses and profit in one simple place.",
  manifest: "/manifest.webmanifest",
  applicationName: "NiagaKit MY"
};

export const viewport: Viewport = {
  themeColor: "#166b55",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
