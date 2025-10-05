import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section id="home" className="container flex flex-col items-center justify-center gap-6 pb-8 pt-6 text-center md:pb-12 md:pt-10 lg:py-32 animate-fade-in">
      <h1 className="text-4xl font-black leading-tight tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
        Aman
      </h1>
      <p className="max-w-[750px] text-lg text-primary sm:text-xl font-semibold">
        MERN Stack Developer
      </p>
      <p className="max-w-[750px] text-base text-muted-foreground sm:text-lg">
        Crafting modern, responsive web applications from front to back.
      </p>
      <div className="flex w-full items-center justify-center space-x-4">
        <Button asChild>
          <Link href="#projects">View My Work</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="#contact">Get in Touch</Link>
        </Button>
      </div>
    </section>
  );
}
