import Blogs from "./components/Blogs";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import TechProfile from "./components/TechProfile";
import MethodologySection from "./components/MethodologySection";
import ExperienceSection from "./components/ExperienceSection";


export default function Home() {
  return (
    <main>
      <Hero />
      <MethodologySection />
      <ExperienceSection />
      <Projects />
      <Blogs />
      <TechProfile />
    </main>
  );
} 