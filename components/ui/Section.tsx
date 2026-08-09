import { Container } from "./Container";
import { Reveal } from "./Reveal";

type SectionVariant = "default" | "tinted" | "dark";

const variantStyles: Record<
  SectionVariant,
  { bg: string; heading: string; subtitle: string; tint: string }
> = {
  default: {
    bg: "bg-surface",
    heading: "text-accent",
    subtitle: "text-primary",
    tint: "",
  },
  tinted: {
    bg: "bg-surface-tinted",
    heading: "text-accent",
    subtitle: "text-primary",
    tint: "",
  },
  dark: {
    bg: "bg-surface-dark text-white",
    heading: "text-accent",
    subtitle: "text-white",
    tint: "",
  },
};

export function Section({
  id,
  title,
  subtitle,
  variant = "default",
  glow = false,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  variant?: SectionVariant;
  glow?: boolean;
  children: React.ReactNode;
}) {
  const styles = variantStyles[variant];
  const isDark = variant === "dark";

  return (
    <section id={id} className={`relative overflow-hidden py-16 sm:py-24 ${styles.bg}`}>
      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
        />
      )}
      <Container className="relative">
        <Reveal>
          <p
            className={`text-sm font-medium uppercase tracking-widest mb-3 ${styles.heading}`}
          >
            {title}
          </p>
          {subtitle && (
            <h2
              className={`text-3xl sm:text-4xl font-semibold mb-12 ${styles.subtitle}`}
            >
              {subtitle}
            </h2>
          )}
        </Reveal>
        {children}
      </Container>
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 translate-x-1/3 translate-y-1/3 rounded-full bg-accent/10 blur-3xl"
        />
      )}
    </section>
  );
}
