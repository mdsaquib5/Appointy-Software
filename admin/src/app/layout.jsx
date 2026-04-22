import { montserrat } from "../fonts/font";
import "./globals.css";
import "./responsive.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "Provider Dashboard | Appointy",
  description: "Manage your appointments, availability, and services with ease.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={montserrat.className}>
        <Toaster position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
