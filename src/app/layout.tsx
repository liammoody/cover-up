import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cover-Up",
  description: "A daily word puzzle game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#1a1a2e" />
      </head>
      <body className="bg-surface text-white min-h-dvh overflow-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
