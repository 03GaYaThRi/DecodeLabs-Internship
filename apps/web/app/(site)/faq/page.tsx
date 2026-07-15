import { FaqSection } from "@/components/community";
import { PageHero } from "@/components/marketing-pages";

export default function FaqPage() {
  return (
    <main>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Clear answers for confident next steps"
        description="Understand donor milk safety, clinical priority, AI boundaries, privacy, and how the care network works."
      />
      <FaqSection />
    </main>
  );
}
