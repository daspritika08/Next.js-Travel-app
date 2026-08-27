import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "Travel",
  description: "Trevel UI/UX  App for camping",
};

export default function RootLayout({ 
  children,
}: {
      childern: React.ReactNode
}) {
  return (
    <html
      lang="en">
      <body >
       <NavBar />
        <main className="relatove overflow-hidden">
          {children}
          <Footer />
        </main>
       
        </body>
    </html>
  );
}
