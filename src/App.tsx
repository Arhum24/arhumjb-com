import Hero from "./components/Hero";
import { Nav, About, Experience, Projects, OpenSource, Writing, Contact, Footer } from "./components/Sections";

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Hero />
      <Nav />
      <main>
        <About />
        <Experience />
        <Projects />
        <OpenSource />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
