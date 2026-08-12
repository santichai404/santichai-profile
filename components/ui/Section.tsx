import { Container } from "./Container";
import { Rule } from "./Rule";
import { Reveal } from "./Reveal";

export function Section({
  id,
  label,
  count,
  heading,
  tone = "ground",
  children,
}: {
  id: string;
  label: string;
  count?: string;
  heading?: string;
  tone?: "ground" | "panel";
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={tone === "panel" ? "bg-panel" : "bg-ground"}>
      <Container className="py-20 sm:py-28">
        <Reveal>
          <Rule label={label} count={count} />
          {heading ? (
            <h2 className="mt-7 max-w-[22ch] text-balance text-[clamp(26px,4.5vw,36px)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              {heading}
            </h2>
          ) : null}
        </Reveal>
        <div className="mt-10 sm:mt-12">{children}</div>
      </Container>
    </section>
  );
}
