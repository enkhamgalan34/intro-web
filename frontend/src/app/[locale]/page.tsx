import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Services & Projects are async server components (fetch from backend) */}
      <Services />
      <Projects />
      <Contact />
      <footer className="border-t border-white/5 py-10 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Amgaa · Full-Stack Developer
      </footer>
    </>
  );
}
