import Nav from "./components/Nav";
import Hero from "./components/Hero";
import {
  About,
  Services,
  Schedule,
  Credentials,
} from "./components/Sections";
import Booking from "./components/Booking";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Experience } from "./components/Experience";


export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Credentials/>
        <Services />
        <Experience/>
        <Schedule />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
