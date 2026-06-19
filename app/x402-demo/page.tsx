import { X402UnlockDemo } from "@/components/x402/X402UnlockDemo";
import { Container } from "@/components/ui/Container";

export default function X402DemoPage() {
  return (
    <section className="py-8 md:py-12">
      <Container>
        <X402UnlockDemo />
      </Container>
    </section>
  );
}
