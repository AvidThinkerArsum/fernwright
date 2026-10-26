import { readFileSync } from "node:fs";
import path from "node:path";
import { Brief } from "@/components/Brief";
import { Costs } from "@/components/Costs";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/hero/Hero";
import { MobileBar, Nav } from "@/components/Nav";
import { Process } from "@/components/Process";
import { Proof } from "@/components/Proof";
import { Stories } from "@/components/Stories";
import { Trust } from "@/components/Trust";
import { Work } from "@/components/Work";
import type { Sketch } from "@/components/hero/FirstSketch";
import { lineworkFile } from "@/lib/lineworkKey";
import { SITE } from "@/lib/site";

/** The hero's precomputed drawing, read at build time so it ships inside the HTML. */
function heroSketch(): Sketch | undefined {
  try {
    const file = path.join(process.cwd(), "public", lineworkFile(SITE.hero.photo.id, SITE.hero.engine, 1200));
    const j = JSON.parse(readFileSync(file, "utf8")) as Sketch;
    return j.strokes?.length ? { outW: j.outW, outH: j.outH, strokes: j.strokes, lines: j.lines } : undefined;
  } catch {
    return undefined; // not precomputed yet: the hero traces it in the browser instead
  }
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-sm focus:bg-graphite focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero sketch={heroSketch()} />
        <Proof />
        <Costs />
        <Stories />
        <Work />
        <Trust />
        <Process />
        <Brief />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
