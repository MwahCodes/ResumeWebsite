import { Section } from "@/components/Section";
import { ScrollBorders } from "@/components/ScrollBorders";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useExperience, useEducation, useSkills, useProjects } from "@/hooks/use-resume";
import { motion } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone, 
  ExternalLink,
  Code2,
  Briefcase,
  GraduationCap,
  Download
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { data: experiences } = useExperience();
  const { data: education } = useEducation();
  const { data: skills } = useSkills();
  const { data: projects } = useProjects();
  
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-accent/20 selection:text-primary">
      <ThemeToggle />
      <ScrollBorders />

      {isResumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setIsResumeOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] bg-background/90 rounded-2xl shadow-2xl overflow-hidden border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsResumeOpen(false)}
              className="absolute top-3 right-3 px-3 py-1.5 text-sm font-medium rounded-full bg-background/80 border border-border hover:bg-muted transition-colors"
            >
              Close
            </button>
            <iframe
              src="/Raheem%20Shanti%20Resume.pdf"
              title="Raheem Shanti Resume"
              className="w-full h-[90vh] max-h-[calc(90vh-1rem)]"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      )}
      
      {/* HERO SECTION */}
      <Section id="hello" className="flex items-center justify-center">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xl md:text-2xl font-mono text-accent mb-4">Hello, I'm</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-primary">
              Raheem<br />Shanti
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light leading-relaxed"
          >
            A full-stack developer crafting clean, efficient, and user-centric digital experiences.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex gap-6 pt-4"
          >
            <a href="https://github.com/MwahCodes" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full hover:bg-muted transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/raheem-shanti-a56915236/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full hover:bg-muted transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:raheemtoo@gmail.com" className="p-3 rounded-full hover:bg-muted transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>
        </div>
      </Section>

      {/* ABOUT SECTION */}
      <Section id="about" title="About Me">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
            <p>
              I'm a student of computer science and software engineer. 
              I like creating thoughtful, reliable programs and resolving practical issues. 
              I enjoy working on projects that have a significant influence on how people use 
              technology on a daily basis. I enjoy working across the stack, from creating secure, 
              clean user interfaces to developing the backend logic that supports them.
            </p>
            <div className="pt-8">
              <button 
                onClick={() => window.open("/Raheem%20Shanti%20Resume.pdf", "_blank")}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 font-medium"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </button>
            </div>
          </div>
          
          <div className="md:col-span-5 flex flex-col gap-4">
            {/* Portrait Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] w-full max-w-[300px] mx-auto md:ml-auto overflow-hidden rounded-3xl border border-border shadow-xl cursor-pointer group"
              onClick={() => setIsResumeOpen(true)}
            >
              <img
                src="/ResumeImage.png"
                alt="Raheem Shanti Resume preview"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-sm font-medium text-primary-foreground tracking-wide">
                Tap to view resume
              </div>
            </motion.div>

            {/* Aesthetic decorative code element - Now smaller and rectangular */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[240px] mx-auto md:ml-auto"
            >
              <div className="bg-card border border-border rounded-2xl shadow-lg p-4 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Code2 className="w-4 h-4 text-foreground" />
                  </div>
                  <div className="space-y-1 w-full">
                    <div className="h-1 w-3/4 bg-muted rounded-full" />
                    <div className="h-1 w-1/2 bg-muted rounded-full" />
                  </div>
                </div>
                <div className="space-y-1.5 text-[10px] font-mono text-muted-foreground">
                  <p>&gt; const dev = "Raheem";</p>
                  <p>&gt; dev.status = "Ready";</p>
                  <p className="animate-pulse">&gt; _</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* RESUME SECTION */}
      <Section id="resume" title="Experience">
        <div className="space-y-8">
          <h3 className="text-2xl font-bold flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-accent" />
            Work History
          </h3>
          
          <div className="space-y-12 pl-4 border-l-2 border-border/50">
            {experiences?.map((exp, idx) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8"
              >
                <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-background border-2 border-accent" />
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                  <h4 className="text-xl font-bold text-foreground">{exp.role}</h4>
                  <span className="font-mono text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">{exp.duration}</span>
                </div>
                <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                  <span className="font-medium text-foreground">{exp.company}</span>
                  <span>•</span>
                  <span className="text-sm">{exp.location}</span>
                </div>
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* EDUCATION SECTION */}
      <Section id="education" title="Education">
        <div className="space-y-8">
          <h3 className="text-2xl font-bold flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-accent" />
            Academic Background
          </h3>
          
          <div className="grid gap-6 md:grid-cols-2">
            {education?.map((edu) => (
              <div key={edu.id} className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors shadow-sm">
                <h4 className="text-lg font-bold mb-1">{edu.school}</h4>
                <p className="text-accent font-medium mb-4">{edu.degree}</p>
                <div className="flex justify-between text-sm text-muted-foreground font-mono">
                  <span>{edu.duration}</span>
                  <span>{edu.location}</span>
                </div>
                {edu.gpa && <p className="mt-4 text-sm font-medium">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SKILLS SECTION */}
      <Section id="skills" title="Skills">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skills?.map((skillGroup, idx) => (
            <motion.div 
              key={skillGroup.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-md transition-all"
            >
              <h3 className="text-xl font-bold mb-6 text-foreground border-b border-border pb-4">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.split(',').map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-muted/50 text-foreground rounded-xl text-sm font-medium border border-transparent hover:border-accent/20 transition-colors cursor-default"
                  >
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* PROJECTS SECTION */}
      <Section id="projects" title="Projects">
        <div className="grid gap-8 md:grid-cols-2">
          {projects?.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">{project.title}</h3>
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-muted/50 text-muted-foreground hover:bg-accent hover:text-white transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
                
                <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="pt-6 border-t border-border mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.split(',').map((tech) => (
                      <span 
                        key={tech} 
                        className="text-xs font-mono font-medium text-muted-foreground px-2 py-1 bg-muted rounded-md"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Hover Effect Border */}
              <div 
                className={`absolute inset-0 border-2 border-accent rounded-3xl pointer-events-none transition-opacity duration-300 ${
                  hoveredProject === project.id ? "opacity-100" : "opacity-0"
                }`} 
              />
            </motion.div>
          ))}
          
          {/* GitHub Call to Action Card */}
          <motion.a
            href="https://github.com/MwahCodes"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center p-8 rounded-3xl border-2 border-dashed border-border hover:border-accent/50 hover:bg-muted/30 transition-all cursor-pointer group h-full min-h-[300px]"
          >
            <Github className="w-16 h-16 text-muted-foreground/50 group-hover:text-accent mb-4 transition-colors" />
            <h3 className="text-xl font-bold text-muted-foreground group-hover:text-foreground">View more on GitHub</h3>
          </motion.a>
        </div>
      </Section>

      {/* FOOTER */}
      <footer id="footer" className="py-12 md:py-24 bg-muted/30 border-t border-border mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-2xl font-display font-bold text-primary mb-2">Raheem Shanti</h2>
          </div>
          
          <div className="flex flex-col gap-4 md:items-end">
            <a href="mailto:raheemtoo@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors">
              <span>raheemtoo@gmail.com</span>
              <Mail className="w-4 h-4" />
            </a>
            <a href="tel:4793329004" className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors">
              <span>479-332-9004</span>
              <Phone className="w-4 h-4" />
            </a>
            <div className="flex items-center gap-3 text-muted-foreground">
              <span>Fayetteville, AR</span>
              <MapPin className="w-4 h-4" />
            </div>
            <div className="flex gap-4 mt-2">
              <a href="https://github.com/MwahCodes" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/raheem-shanti-a56915236/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://rshanti.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center mt-12 text-sm text-muted-foreground/50">
          © {new Date().getFullYear()} Raheem Shanti. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
