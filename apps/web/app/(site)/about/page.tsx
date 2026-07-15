import { AboutContent, PageHero } from "@/components/marketing-pages";

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About MotherMilk Connect"
        title="A safer care network around every beginning"
        description="We connect families and trusted providers so every baby can access safe nutrition and every mother can access compassionate support."
      />
      <AboutContent />
    </main>
  );
}
