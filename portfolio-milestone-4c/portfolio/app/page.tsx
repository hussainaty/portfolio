import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { MarqueeBand, Services } from "@/components/sections/Practice";
import { Experience } from "@/components/sections/Experience";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <MarqueeBand />
      <Services />
      <About />
      <Experience />
    </>
  );
}
