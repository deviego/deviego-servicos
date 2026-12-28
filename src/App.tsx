import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Contact } from "./components/Contact";
import { Explorations } from "./components/Explorations";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Pillars } from "./components/Pillars";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaded = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isLoading ? "hidden" : "";
    if (!isLoading) {
      ScrollTrigger.refresh();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-full focus:bg-text-primary focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Ir para o conteúdo
      </a>
      {isLoading ? <LoadingScreen onComplete={handleLoaded} /> : null}
      <Navbar />
      <main>
        <Hero ready={!isLoading} />
        <Projects />
        <Services />
        <HowItWorks />
        <Explorations />
        <Pillars />
        <Contact />
      </main>
    </>
  );
}
