import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Streamem | Memory index",
  description:
    "Explore a synthetic archive of project decisions and field notes.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
