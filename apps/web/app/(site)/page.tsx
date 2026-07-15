import { CallToAction } from "@/components/community";
import { Hero } from "@/components/hero";
import { HomeHighlights } from "@/components/marketing-pages";

export default function Home() {
  return (
    <main className="overflow-hidden dark:bg-slate-950">
      <Hero />
      <HomeHighlights />
      <CallToAction />
    </main>
  );
}
