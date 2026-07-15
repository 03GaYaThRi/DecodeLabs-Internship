import { Footer } from "@/components/community";
import { Navbar } from "@/components/navbar";
import { PageTransition } from "@/components/page-transition";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-ink dark:bg-slate-950 dark:text-white">
      <Navbar />
      <PageTransition>{children}</PageTransition>
      <Footer />
    </div>
  );
}
