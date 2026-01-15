import Navbar from "@/components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import MenuSection from "./components/FoodSection/MenuSection";
import AboutSection from "./components/About/AboutSection";
import OrderSection from "./components/Order/OrderSection";
import Footer from "./components/Footer/Footer";
import SectionDivider from "./components/SectionDivider";

import DotGrid from "@/components/DotGrid";

function App() {
  return (
    <div className="relative min-h-screen bg-black">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.14]">
        <DotGrid
          dotSize={2}
          gap={28}
          baseColor="#ffffff"
          activeColor="#ffffff"
          proximity={140}
          speedTrigger={120}
          shockRadius={220}
          shockStrength={4}
          resistance={800}
          returnDuration={1.6}
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />

        <SectionDivider />
        <MenuSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <OrderSection />
        <Footer />
      </div>
    </div>
  );
}

export default App;
