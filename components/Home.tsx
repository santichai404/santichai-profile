import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Overview } from "./Overview";
import { Projects } from "./Projects";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { content, type Locale } from "@/data/content";

export function Home({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <>
      <Navbar content={c} />
      <main>
        <Hero content={c} />
        <Overview content={c} />
        <Projects content={c} />
        <Contact content={c} />
      </main>
      <Footer content={c} />
    </>
  );
}
