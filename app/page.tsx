import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import ServiceArea from "@/components/ServiceArea";
import Testimonials from "@/components/Testimonials";
import Quote from "@/components/Quote";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-sun-100 min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <About />
      <ServiceArea />
      <Testimonials />
      <Quote />
      <Footer />
    </main>
  );
}
