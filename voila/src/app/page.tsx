import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Shop from "@/components/sections/Shop";
import Events from "@/components/sections/Events";
import Collaborations from "@/components/sections/Collaborations";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Shop />
      <Events />
      <Collaborations />
      <Contact />
      <Footer />
    </main>
  );
}
