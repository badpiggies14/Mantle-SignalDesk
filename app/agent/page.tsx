import { AgentPassport } from "@/components/agent/AgentPassport";
import { Container } from "@/components/ui/Container";
import { agentRegistration } from "@/lib/agentRegistration";

export default function AgentPage() {
  return (
    <section className="py-8 md:py-12">
      <Container>
        <AgentPassport registration={agentRegistration} />
      </Container>
    </section>
  );
}
