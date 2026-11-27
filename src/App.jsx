import About from "./components/About";
import Contact from "./components/Contact";
import CurrentlyExploring from "./components/CurrentlyExploring";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow-purple" aria-hidden="true" />
      <div className="bg-glow-blue" aria-hidden="true" />
      <div className="bg-noise" aria-hidden="true" />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <CurrentlyExploring />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
