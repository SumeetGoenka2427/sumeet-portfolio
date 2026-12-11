import Hero from "./components/site/hero";
import Marquee from "./components/site/marquee";
import Work from "./components/site/work";
import Services from "./components/site/services";
import About from "./components/site/about";
import Journey from "./components/site/journey";
import Process from "./components/site/process";
import Contact from "./components/site/contact";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <About />
        <Journey />
        <Process />
      </main>
      <Contact />
    </>
  );
}
