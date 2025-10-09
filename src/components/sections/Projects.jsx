import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Resume Builder By Aman',
      description: 'Developed a dynamic, Resume Builder web application leveraging Generative AI to streamline career document creation. The application features a real-time editor.',
      tech: ['React', 'TypeScript', 'Next.js', 'Generative AI', 'UX/UI Design', 'Tailwind CSS', 'Genkit', 'Vercel'],
      image: PlaceHolderImages.find(img => img.id === 'project-5'),
      demoUrl: 'https://resume-builder-by-aman.vercel.app',
      repoUrl: '#',
    },
    {
      title: 'Consultancy Service website',
      description: 'This is software and blockchain consulting firm service website built on wordpress by me for my Fiverr client.',
      tech: ['Wordpress', 'Blockchain'],
      image: PlaceHolderImages.find(img => img.id === 'project-4'),
      demoUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'Employer Dashboard (Custom php)',
      description: 'A custom dashboard for employers to manage job postings and applications, built with PHP and JavaScript.',
      tech: ['PHP', 'JavaScript', 'CSS', 'Wordpress'],
      image: PlaceHolderImages.find(img => img.id === 'project-1'),
      demoUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'Candidate custom dashboard',
      description: 'A custom dashboard for candidates to track their application status and manage their profile, built with PHP and MySQL.',
      tech: ['PHP', 'JavaScript', 'MySQL', 'Wordpress'],
      image: PlaceHolderImages.find(img => img.id === 'project-2'),
      demoUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'Job Portal (custom Php)',
      description: 'A comprehensive job portal connecting employers and candidates, featuring search, applications, and user dashboards.',
      tech: ['PHP', 'MySQL', 'JavaScript', 'CSS', 'Wordpress'],
      image: PlaceHolderImages.find(img => img.id === 'project-3'),
      demoUrl: '#',
      repoUrl: '#',
    },
  ];

  return (
    <section id="projects" className="container py-12 md:py-24 animate-fade-in" style={{ animationDelay: '400ms' }}>
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Projects</h2>
        <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
          A selection of projects I've worked on.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.title} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            {project.image && (
              <div className="aspect-video overflow-hidden">
                <Image
                  src={project.image.imageUrl}
                  alt={project.image.description}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                  data-ai-hint={project.image.imageHint}
                />
              </div>
            )}
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge key={t} variant="secondary">{t}</Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription>{project.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex justify-end gap-2 bg-muted/50 p-4">
              <Button asChild size="sm">
                <Link href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink /> Demo
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
