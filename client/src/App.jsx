
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";

export default function App() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch("/api/portfolio")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setD)
      .catch(() =>
        setErr("Server connection failed. Please check backend.")
      );
  }, []);

  if (err) return <main className="min-h-screen bg-black p-10 text-white">{err}</main>;

  if (!d) return <main className="min-h-screen bg-black p-10 text-white">Loading...</main>;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main id="home" className="min-h-screen">
        <Hero data={d} />
        <About data={d} />
        <Skills skills={d.skills} />
        <Experience experience={d.experience} />
        <Education education={d.education} />
        <Projects projects={d.projects} />
        <Contact contact={d.contact} />
      </main>
    </div>
  );
}
