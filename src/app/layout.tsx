import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laurentius Taruna Djaja | DevOps Engineer",
  description: "Portfolio of Laurentius Taruna Djaja - DevOps Engineer, Cloud Infrastructure Engineer, Technology Architect",
  keywords: ["DevOps", "Cloud Infrastructure", "Kubernetes", "Portfolio", "Laurentius Taruna Djaja"],
  icons: {
    icon: "/profile.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}