import { useState } from "react";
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
import AdminPortal from "./components/AdminPortal";

export default function App() {
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <>
      <Nav onOpenAdmin={() => setAdminOpen(true)} />
      <main>
        <Hero />
        <About />
        <Credentials />
        <Services />
        <Experience />
        <Schedule />
        <Booking />
        <Contact />
      </main>
      <Footer onOpenAdmin={() => setAdminOpen(true)} />
      <AdminPortal open={adminOpen} onClose={() => setAdminOpen(false)} />
    </>
  );
}
