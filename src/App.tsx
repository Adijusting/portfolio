import { useEffect, useRef } from "react";
import { HashRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import Frame from "./components/Frame";
import MenuBar from "./components/MenuBar";
import SkipLink from "./components/SkipLink";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import QuickLinks from "./components/QuickLinks";
import Resumes from "./components/Resumes";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Leadership from "./components/Leadership";
import Education from "./components/Education";
import Contact from "./components/Contact";
import { absoluteUrl, baseMeta, routeMeta, siteUrl } from "./data/siteMeta";

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

/** HashRouter keeps the document path at "/", so the section lives in the fragment. */
function canonicalUrl(route: string) {
  const url = new URL(siteUrl);
  url.hash = route === "/" ? "" : route;
  return url.toString();
}

/** React Router matches "/Projects" and "/projects/" to "/projects"; match the metadata the same way. */
function normalizeRoute(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, "") || "/";
  return trimmed.length > 1 ? trimmed.toLowerCase() : trimmed;
}

function applyRouteMeta(route: string) {
  const meta = routeMeta[route] ?? baseMeta;
  // Unknown paths render the home page, so point the canonical at home, not the stray path.
  const canonical = canonicalUrl(route in routeMeta ? route : "/");

  document.title = meta.title;
  upsertMeta("name", "description", meta.description);
  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.description);
  upsertMeta("property", "og:url", canonical);
  upsertMeta("property", "og:image", absoluteUrl("og.png"));

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.setAttribute("rel", "canonical");
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute("href", canonical);
}

/**
 * On a client-side route change: refresh the metadata, reset the scroll position for
 * forward navigations, and move focus to the new page's heading, so keyboard and
 * screen-reader users land on the new content instead of the nav link they activated.
 */
function RouteChange() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const route = normalizeRoute(pathname);
  // Comparing routes (not a "first render" flag) survives StrictMode's double effects,
  // and keeps "/Projects" -> "/projects" from counting as a new page.
  const previousRoute = useRef(route);

  useEffect(() => {
    applyRouteMeta(route);

    if (previousRoute.current === route) return;
    previousRoute.current = route;

    // Back/forward: the browser restores the old scroll position, so leave it alone.
    // "instant" because the stylesheet sets scroll-behavior: smooth on <html>.
    if (navigationType !== "POP") window.scrollTo({ top: 0, behavior: "instant" });

    const heading = document.querySelector<HTMLElement>("#main h1, #main h2");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }, [route, navigationType]);

  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <section aria-label="Quick links" className="border-t border-line">
        <QuickLinks />
      </section>
      <section aria-label="Resumes" className="border-t border-line section-alt">
        <Resumes />
      </section>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RouteChange />
      <Frame>
        <SkipLink />
        <MenuBar />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/leadership" element={<Leadership />} />
            <Route path="/education" element={<Education />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </Frame>
    </HashRouter>
  );
}
