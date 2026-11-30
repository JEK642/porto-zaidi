import "./styles/global.css";
import "./styles/site.css";

import Navbar   from "./components/Navbar";
import Hero     from "./components/Hero";
import TechBand from "./components/TechBand";
import About    from "./components/About";
import Projects from "./components/Projects";
import Contact  from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TechBand />
      <About />
      <Projects />
      <Contact />
    </>
  );
}