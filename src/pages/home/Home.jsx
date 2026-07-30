import { useEffect, useState } from "react";

import Loading from "../../components/Loading";

import HeroSection from "./components/HeroSection";
import Section_1 from "./components/Section_1";
import Section_2 from "./components/Section_2";
import Section_3 from "./components/Section_3";
import Section_4 from "./components/Section_4";
import Section_5 from "./components/Section_5";
import Section_6 from "./components/Section_6";
import { useScrollTop } from "../../lib/useScrollTop";
import PageTitle from "../../components/PageTitle";

export default function Home() {
  useScrollTop();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <PageTitle title={"HOME"} />
      <HeroSection />
      <Section_1 />
      <Section_2 />
      <Section_3 />
      <Section_4 />
      <Section_5 />
      <Section_6 />
    </div>
  );
}
