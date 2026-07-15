import { PageHero } from "@/components/marketing-pages";
import { Workflow } from "@/components/workflow";

export default function HowItWorksPage() {
  return (
    <main>
      <PageHero
        eyebrow="How it works"
        title="From an urgent need to coordinated care"
        description="Follow a clear pathway through verified milk banks, lactation support, donor screening, and long-term infant health tools."
      />
      <Workflow />
    </main>
  );
}
