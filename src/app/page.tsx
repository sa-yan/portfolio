import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import SideRail from "@/components/SideRail";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-14">
          <SideRail />
          <div className="space-y-20 sm:space-y-24">
            <About />
            <Projects />
            <Skills />
            <Resume />
            <Contact />
          </div>
        </div>
      </main>
    </>
  );
}
