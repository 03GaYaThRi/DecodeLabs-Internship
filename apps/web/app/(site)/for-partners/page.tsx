import { PartnersCommunity } from "@/components/community";
import { PageHero } from "@/components/marketing-pages";

export default function ForPartnersPage() {
  return (
    <main>
      <PageHero
        eyebrow="For care partners"
        title="Coordinate safer maternal-infant care at network scale"
        description="Give hospitals, milk banks, consultants, and NGOs shared workflows for referrals, inventory, outreach, and outcomes."
      />
      <PartnersCommunity />
    </main>
  );
}
