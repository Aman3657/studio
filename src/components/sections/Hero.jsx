import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, MapPin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  // Using a placeholder for the profile picture for now.
  const profileImage = {
      imageUrl: "https://picsum.photos/seed/aman-profile/400/400",
      description: "A professional headshot of Aman.",
      imageHint: "professional headshot"
  };

  return (
    <section id="home" className="container px-8 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center justify-center py-12 md:py-24 lg:py-32 animate-fade-in">
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <p className="max-w-[750px] text-lg text-primary sm:text-xl font-semibold">
          Wordpress Developer & Operations & Platform Intern || C++ || DSA || Javascript
        </p>
        <h1 className="text-4xl font-black leading-tight tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl mt-2">
          Aman Kumar Gupta
        </h1>
        <p className="max-w-[600px] text-base text-muted-foreground sm:text-lg mt-4">
          Crafting modern, responsive web applications from front to back, with a passion for clean code and intuitive user experiences.
        </p>
        <div className="flex items-center gap-2 mt-4 text-muted-foreground">
            <MapPin className="h-5 w-5" />
            <span>Varanasi, Uttar Pradesh, India</span>
        </div>
        <div className="flex w-full items-center justify-center md:justify-start space-x-4 mt-8">
          <Button asChild size="lg">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
        <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
          <Link href="https://github.com/aman" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github className="h-7 w-7 text-muted-foreground transition-colors hover:text-foreground" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link href="https://linkedin.com/in/aman" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin className="h-7 w-7 text-muted-foreground transition-colors hover:text-foreground" />
            <span className="sr-only">LinkedIn</span>
          </Link>
        </div>
      </div>
      <div className="relative flex justify-center items-center">
        <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-primary/20">
            <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                width={400}
                height={400}
                className="h-full w-full object-cover"
                data-ai-hint={profileImage.imageHint}
                priority
            />
        </div>
      </div>
    </section>
  );
}
