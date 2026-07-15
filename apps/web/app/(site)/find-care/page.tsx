import { Features } from "@/components/features";
import { PageHero } from "@/components/marketing-pages";

export default function FindCarePage() {
  return (
    <main>
      <PageHero
        eyebrow="Find care"
        title="The right support for your family, all in one place"
        description="Discover verified milk banks, lactation consultants, donor pathways, AI education, and health tracking."
      />
      <Features />
    </main>
  );
}
