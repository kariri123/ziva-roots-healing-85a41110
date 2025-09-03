import Hero from "@/components/Hero";
import About from "@/components/About";
import Community from "@/components/Community";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <About />
      <Community />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;