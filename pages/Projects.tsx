import React from 'react';
import { ExternalLink, Github, Code } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">Projects</h1>
          <p className="text-slate-400 text-lg max-w-2xl animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            A showcase of my work in Large Language Models, AI Agents, and scalable Data Science architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <article 
              key={project.id} 
              className="group bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-800 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/10 flex flex-col opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 150 + 200}ms` }}
            >
              <div className="h-64 overflow-hidden relative">
                {/* Clickable Image -> Detail Page */}
                <Link to={`/projects/${project.id}`} aria-label={`View project details: ${project.title}`}>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent opacity-80"></div>
                </Link>
                
                {/* External Actions overlay (Stop propagation to prevent navigating to detail page when clicked) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 pointer-events-none">
                   <div className="flex gap-4 justify-end mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 pointer-events-auto">
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-darker/80 rounded-full text-white hover:text-primary transition-colors"
                          title="View Source on GitHub"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      <a 
                        href={project.link} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-darker/80 rounded-full text-white hover:text-primary transition-colors"
                        title="View Live Demo"
                      >
                        <ExternalLink size={20} />
                      </a>
                   </div>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                {/* Clickable Title */}
                <Link to={`/projects/${project.id}`}>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                </Link>
                
                <p className="text-slate-400 mb-6 leading-relaxed flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-slate-800/50 text-slate-300 text-xs font-medium rounded-full border border-slate-700/50 flex items-center gap-1">
                      <Code size={12} className="text-primary/70" /> {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;