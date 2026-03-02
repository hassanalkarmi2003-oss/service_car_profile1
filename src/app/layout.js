import Header from "../components/Header";
import Footer from "../components/Footer";
import "./css/bootstrap.min.css";
import "./globals.css";
import "./css/custom.css";

export const metadata = {
  title: "HK Service - Car Care Center",
  description: "Professional car care services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
