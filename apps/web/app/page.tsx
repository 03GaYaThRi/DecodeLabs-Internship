import { Community, Footer } from "@/components/community";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Workflow } from "@/components/workflow";

export default function Home() {
  return (
    <main className="overflow-hidden dark:bg-slate-950">
      <Navbar />
      <Hero />
      <Workflow />
      <Features />
      <Community />
      <Footer />
    </main>
  );
}
