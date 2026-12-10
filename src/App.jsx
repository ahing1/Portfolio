import { Nav } from "./components/Nav.jsx";
import { Hero } from "./components/Hero.jsx";
import { Projects } from "./components/Projects.jsx";
import { StackSpiral } from "./components/StackSpiral.jsx";
import { Experience } from "./components/Experience.jsx";
import { ContactSection } from "./components/Contact.jsx";
import { Footer } from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <StackSpiral />
        <Experience />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
