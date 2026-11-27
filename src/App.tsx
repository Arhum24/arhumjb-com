import Hero from "./components/Hero";
import { Nav, About, Experience, Projects, Writing, Contact, Footer } from "./components/Sections";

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
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
