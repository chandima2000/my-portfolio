import Blogs from "./components/Blogs";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import TechProfile from "./components/TechProfile";
import MethodologySection from "./components/MethodologySection";
import ExperienceIntro from "./components/ExperienceIntro";


export default function Home() {
  return (
    <main>
      <Hero />
      <MethodologySection />
      <ExperienceIntro />
      <Projects />
      <Blogs />
      <TechProfile />
    </main>
  );
} 