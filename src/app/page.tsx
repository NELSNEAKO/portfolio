import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Services />
        <Work />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
