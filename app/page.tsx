"use client";

import dynamic from "next/dynamic";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ParticlesBackground from "./components/ParticlesBackground";
import CharacterRain from "./components/CharacterRain";
import { useLanguage } from "./contexts/LanguageContext";

const EasterEgg = dynamic(() => import("./components/EasterEgg"), {
  ssr: false,
});

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen relative">
      <ParticlesBackground />
      <CharacterRain />
      <Navbar />
      <div className="glitch-reveal glitch-reveal-1">
        <Hero />
      </div>
      <div className="glitch-reveal glitch-reveal-2">
        <About />
      </div>
      <div className="glitch-reveal glitch-reveal-3">
        <Skills />
      </div>
      <div className="glitch-reveal glitch-reveal-4">
        <Projects />
      </div>
      <div className="glitch-reveal glitch-reveal-5">
        <Contact />
      </div>
      <EasterEgg />
      <footer className="glitch-reveal glitch-reveal-6 border-t border-white/10 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-strong rounded-[24px] p-8 shadow-ios text-center">
            <p className="text-white/70 font-medium">
              © {new Date().getFullYear()} Mateo Persich - Software Engineer. {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
