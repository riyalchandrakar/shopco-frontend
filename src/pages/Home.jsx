import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductSection from "../components/ProductSection";
import DressStyle from "../components/DressStyle";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductSection title="NEW ARRIVALS" />
      <ProductSection title="TOP SELLING" />
      <DressStyle />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
}
