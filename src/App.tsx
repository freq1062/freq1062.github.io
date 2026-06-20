import ThreeBackground from "./components/ThreeBackground";
import NavBar from "./components/NavBar";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import ProjectsSection from "./sections/ProjectsSection";
import BlogSection from "./sections/BlogSection";
import ContactSection from "./sections/ContactSection";
import Footer from "./sections/Footer";

/**
 * App shell.
 *
 * ConstellationBorder components are rendered inside each section
 * (About, Projects, Blog, Contact) — no ref or overlay needed at
 * the App level.
 */
export default function App() {
  return (
    <div className="relative min-h-screen bg-black">
      <ThreeBackground />

      {/* Dark vignette overlay */}
      <div className="fixed inset-0 z-10 bg-gradient-to-b from-black/30 via-transparent to-black/70 pointer-events-none" />

      <div className="relative z-20">
        <NavBar />

        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <BlogSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
