
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWallet from "@/components/FloatingWallet";

export const metadata = {
  title: "Sahulat | Everyday Services",
  description: "Book trusted service professionals with Sahulat.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <Navbar />

        <main>{children}</main>

        <Footer />

        <FloatingWallet />
      </body>
    </html>
  );
}
