import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/Landing/Hero";
import Features from "../../components/Landing/Features";
import AISection from "../../components/Landing/AISection";
import Pricing from "../../components/Landing/Pricing";
import About from "../../components/Landing/About";
import Footer from "../../components/layout/Footer";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <AISection />
      <Pricing />
      <About />
      <Footer />
    </>
  );
};

export default LandingPage;