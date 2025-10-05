import { Briefcase } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const experiences = [
  {
    company: 'Fiverr',
    location: 'Remote',
    roles: [
      {
        title: 'Freelance Wordpress Developer',
        date: '2023 - Present',
        description: 'Providing Wordpress development, customization, and bug-fixing services to clients on a freelance basis.',
        skills: ['Wordpress', 'Client Communication', 'Project Management'],
      },
    ],
  },
  {
    company: 'JOB BINGE',
    location: 'Remote',
    roles: [
      {
        title: 'Operations & Platform Intern',
        date: 'Jun 2025 - Present',
        description: 'Contributed to multiple areas of platform growth and internal coordination.',
        skills: ['Wordpress Development', 'Database (PHP & MySQL)'],
      },
      {
        title: 'Wordpress Developer Intern',
        date: 'Mar 2025 - Jun 2025',
        description: 'Focused on front-end development and WordPress.',
        skills: ['Front-End Development', 'Wordpress'],
      },
    ],
  },
  {
    company: 'GAOTek Inc.',
    location: 'Remote',
    roles: [
      {
        title: 'Wordpress Web content uploading',
        date: 'Jun 2024 - Sep 2024',
        description: 'Responsible for web content uploading and management.',
        skills: ['Wordpress', 'WooCommerce'],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="container py-12 md:py-24 animate-fade-in" style={{ animationDelay: '300ms' }}>
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Experience</h2>
        <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
          A summary of my professional journey so far.
        </p>
      </div>
      <div className="relative mt-12 max-w-4xl mx-auto">
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border" aria-hidden="true"></div>
        <div className="space-y-12">
          {experiences.map((exp, expIndex) => (
            <div key={expIndex} className="relative">
              <div className="flex items-center">
                <div className="relative w-full">
                  <div className="md:flex items-start">
                    <div className="md:w-1/2 md:pr-8 text-center md:text-right">
                      <h3 className="text-xl font-bold">{exp.company}</h3>
                      <p className="text-muted-foreground">{exp.location}</p>
                    </div>
                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2 bg-background p-1">
                      <div className="bg-primary text-primary-foreground rounded-full p-2 shadow-lg">
                        <Briefcase className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="md:w-1/2 md:pl-8 mt-4 md:mt-0 text-center md:text-left">
                      {exp.roles.map((role, roleIndex) => (
                        <div key={roleIndex} className="mb-6 last:mb-0 bg-card p-6 rounded-lg shadow-md border">
                          <h4 className="font-semibold text-lg">{role.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{role.date}</p>
                          <p className="text-sm">{role.description}</p>
                          <div className="mt-3 flex flex-wrap justify-center md:justify-start gap-2">
                            {role.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
