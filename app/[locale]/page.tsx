"use client";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { About } from "@/components/sections/about";
import { Books } from "@/components/sections/books";
import { Career } from "@/components/sections/career";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Career />
        <Certifications />
        <Books />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
