import { montserrat } from "../fonts/font";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QueryProvider from "@/components/providers/QueryProvider";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "Appointy | Book Your Appointment",
  description: "Discover and book appointments with top-rated specialists across various fields.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={montserrat.className}>
        <QueryProvider>
          <Toaster position="top-center" richColors />
          <Header />
          {children}
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}