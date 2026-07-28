import HeroSection from "./components/HeroSection";
import Section_1 from "./components/Section_1";
import Section_2 from "./components/Section_2";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <Section_1 />
      <Section_2 />
    </div>
  );
}
