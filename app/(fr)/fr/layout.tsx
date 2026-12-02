import type { Metadata } from "next";
import "../../globals.css";

export const metadata: Metadata = {
  title: "Sacha DERET",
  description: "Portfolio de Sacha DERET.",
};

export default function RootLayout({ children }: LayoutProps<"/fr">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
