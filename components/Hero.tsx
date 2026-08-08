import Image from "next/image";
import { Download, Mail } from "lucide-react";
import { Container } from "./ui/Container";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-16"
    >
      <Container className="grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-2 md:gap-16">
        <div className="order-2 md:order-1">
          <p className="text-base text-muted mb-3">Hi, I&apos;m 👋</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl text-accent font-medium sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-6 max-w-xl text-base text-muted sm:text-lg leading-relaxed">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-sm font-medium text-primary hover:border-primary transition-colors"
            >
              <Mail className="h-4 w-4" />
              Get in Touch
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80">
            <div className="absolute inset-0 rounded-full ring-4 ring-border" />
            <Image
              src="/profile.jpg"
              alt={`${profile.name} — ${profile.role}`}
              fill
              className="rounded-full object-cover"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
