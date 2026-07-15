import {
  AiAssistantContent,
  PageHero,
} from "@/components/marketing-pages";

export default function AiAssistantPage() {
  return (
    <main>
      <PageHero
        eyebrow="AI breastfeeding assistant"
        title="Breastfeeding education in the language you trust"
        description="Ask Maya for clear, multilingual educational guidance—with clinical guardrails and immediate emergency escalation."
      />
      <AiAssistantContent />
    </main>
  );
}
