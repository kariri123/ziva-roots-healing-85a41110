import Hero from "@/components/Hero";
import About from "@/components/About";
import Community from "@/components/Community";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TheDream from "@/components/TheDream";
import QuoteBanner from "@/components/QuoteBanner";
import GetInvolved from "@/components/GetInvolved";
import Stories from "@/components/Stories";
import AfricanDivider from "@/components/AfricanDivider";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AfricanDivider tone="earth" />
      <About />
      <AfricanDivider tone="gold" />
      <TheDream />
      <QuoteBanner />
      <AfricanDivider tone="green" />
      <Community />
      <AfricanDivider tone="earth" />
      <Stories />
      <GetInvolved />
      <AfricanDivider tone="gold" />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;