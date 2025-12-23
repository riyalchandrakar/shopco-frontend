import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductSection from "../components/ProductSection";
import DressStyle from "../components/DressStyle";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import { newArrivals } from "../data/newArrivals";
import { topSelling } from "../data/topSelling";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductSection title="NEW ARRIVALS" products={newArrivals} />
      <ProductSection title="TOP SELLING" products={topSelling} />
      <DressStyle />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
}
