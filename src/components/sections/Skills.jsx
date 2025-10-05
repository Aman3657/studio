import { Badge } from '@/components/ui/badge';

export default function Skills() {
  const skills = ['HTML & CSS', 'Wordpress', 'Javascript', 'Bootstrap', 'Vercel', 'Team Management', 'AI Graphic Designing', 'AI Video Editing', 'AI Artist', 'DSA'];

  return (
    <section id="skills" className="container py-12 md:py-24 bg-muted/50 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Skills</h2>
        <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
          Here are some of the technologies I'm proficient in.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="px-4 py-2 text-base sm:text-lg">
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
