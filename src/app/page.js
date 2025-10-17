
import AboutMe from "@/containers/aboutMe";
import Experience from "@/containers/experience";
import Footer from "@/containers/footer";
import Header from "@/containers/header";
import Hero from "@/containers/hero";
import Projects from "@/containers/projects";

export default function Home() {
  return (
    <main className="overflow-x-hidden ">
      <Header />
      <Hero />
    <AboutMe />
    <Experience />
    <Projects />
    <Footer />
    </main>
  );
}
