import { Container } from "@/components/ui/Container";
import { ResearchForm } from "@/components/research/ResearchForm";

export default function ResearchPage() {
  return (
    <section className="py-8 md:py-12">
      <Container>
        <ResearchForm />
      </Container>
    </section>
  );
}
