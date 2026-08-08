import { Container } from "./Container";
import { Reveal } from "./Reveal";

export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">
            {title}
          </p>
          {subtitle && (
            <h2 className="text-3xl sm:text-4xl font-semibold mb-12">
              {subtitle}
            </h2>
          )}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
