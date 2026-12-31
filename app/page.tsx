import About from "./components/About";
import AmbientBackground from "./components/AmbientBackground";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Work from "./components/Work";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <AmbientBackground />

      <ScrollProgress />

      <Navbar />

      <main id="main-content" className="relative z-10">
        <Hero />

        <About />

        <Experience />

        <Skills />

        <Services />

        <Work />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
