import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Silver & Cedar — Premium American Barbershop",
  description:
    "Precision cuts, traditional hot towel shaves, beard trims, and modern grooming at Silver & Cedar.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
