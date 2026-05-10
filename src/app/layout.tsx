import type { Metadata } from "next";
import App from "@/components/App";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Todo",
  description: "Simple todo app"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <App>{children}</App>
      </body>
    </html>
  );
}
