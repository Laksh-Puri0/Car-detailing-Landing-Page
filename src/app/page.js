import Banner from "@/components/Banner";
import Services from "@/components/Services";
import Calendly from "@/components/Calendly";
import FAQ from "@/components/FAQ";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

// Server component: sections are client components but now render on the server (SEO + faster LCP).
export default function Page() {
  return (
    <>
      <main>
        <h1 className="sr-only">
          Royal Touch Auto Detailing — Mobile Car Detailing in Toronto &amp; the GTA
        </h1>
        <Banner />
        <Services />
        <Calendly />
        <FAQ />
        <Reviews />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
