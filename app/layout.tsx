import "./globals.css";

export const metadata = {
  title: "Barbarce",
  description: "Platform belajar bareng Cece",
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