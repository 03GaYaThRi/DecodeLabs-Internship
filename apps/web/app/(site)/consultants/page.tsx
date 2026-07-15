import {
  ConsultantsContent,
  PageHero,
} from "@/components/marketing-pages";

export default function ConsultantsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Lactation consultants"
        title="Expert feeding support that meets you where you are"
        description="Compare verified specialists, languages, appointment modes, and availability for respectful, personalized care."
      />
      <ConsultantsContent />
    </main>
  );
}
