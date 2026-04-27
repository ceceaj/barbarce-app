import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barbarce - Adaptive Learning AI",
  description: "Platform belajar adaptif dengan AI khusus buat kamu.",
  other: {
    "dicoding:email": "ceceaditya893@gmail.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="antialiased font-sans bg-orange-50">
        {children}
      </body>
    </html>
  );
}