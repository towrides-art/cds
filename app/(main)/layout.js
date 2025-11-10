// Custom components
import Header from "@/components/header";
import Footer from "@/components/footer";

// Client Components
import OnScroll from "@/components/client/on-scroll";

export default function RootLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <OnScroll />
    </>
  );
}
