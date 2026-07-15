import { PageHero, ResourcesContent } from "@/components/marketing-pages";

export default function ResourcesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Care library"
        title="Trusted resources for informed feeding decisions"
        description="Explore practical, clinically grounded guides for breastfeeding, donor milk, newborn feeding, and family support."
      />
      <ResourcesContent />
    </main>
  );
}
