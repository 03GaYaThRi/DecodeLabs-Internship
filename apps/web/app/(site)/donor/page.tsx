import { DonorContent, PageHero } from "@/components/marketing-pages";

export default function DonorPage() {
  return (
    <main>
      <PageHero
        eyebrow="Become a milk donor"
        title="Turn a precious surplus into life-giving support"
        description="Begin a secure eligibility journey with certified screening, safe collection, and transparent impact tracking."
      />
      <DonorContent />
    </main>
  );
}
