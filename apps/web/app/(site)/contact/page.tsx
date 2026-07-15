import { ContactContent, PageHero } from "@/components/marketing-pages";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact us"
        title="A real care navigator is ready to listen"
        description="Reach out for platform support, provider partnerships, donation guidance, or help finding the right next step."
      />
      <ContactContent />
    </main>
  );
}
