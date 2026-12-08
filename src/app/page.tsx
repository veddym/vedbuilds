import Starfield from "@/components/Starfield";
import CursorSparkle from "@/components/CursorSparkle";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import {
  About,
  Awards,
  Certifications,
  Education,
  Experience,
  Projects,
  Skills,
} from "@/components/Sections";
import { Contact, Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Starfield />
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Awards />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <CursorSparkle />
    </>
  );
}
