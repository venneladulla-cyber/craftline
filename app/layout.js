import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIFab from "@/components/AIFab";
import { CartProvider } from "@/lib/cart-context";
import { AuthProvider } from "@/lib/auth-context";

export const metadata = {
  title: "Craftline Haven — Handmade goods, and the hands that made them",
  description:
    "An AI-assisted, socially driven marketplace connecting independent artisans with customers, with every purchase supporting a chosen cause.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <Header />
            <main className="stage">{children}</main>
            <Footer />
            <AIFab />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
