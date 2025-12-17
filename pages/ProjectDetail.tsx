import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Code, Layers } from 'lucide-react';
import { PROJECTS } from '../constants';
import Newsletter from '../components/Newsletter';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = PROJECTS.find(p => p.id === id);

  useEffect(() => {
    if (!project) {
      navigate('/projects');
    }
  }, [project, navigate]);

  if (!project) return null;

  // Simple Markdown-ish renderer
  const renderContent = (content: string) => {
    return content.split('\n').map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-4"></div>;
      
      if (trimmed.startsWith('###')) {
        return <h3 key={idx} className="text-2xl font-bold text-white mt-8 mb-4">{trimmed.replace('###', '')}</h3>;
      }
      if (trimmed.startsWith('##')) {
        return <h2 key={idx} className="text-3xl font-bold text-white mt-10 mb-4">{trimmed.replace('##', '')}</h2>;
      }
      if (trimmed.startsWith('-')) {
        return <li key={idx} className="ml-6 list-disc text-slate-300 mb-2 pl-2">{trimmed.substring(1)}</li>;
      }
      if (/^\d+\./.test(trimmed)) {
        return <li key={idx} className="ml-6 list-decimal text-slate-300 mb-2 pl-2">{trimmed.replace(/^\d+\./, '').trim()}</li>;
      }
      
      return <p key={idx} className="text-slate-300 leading-8 mb-4 text-lg">{trimmed}</p>;
    });
  };

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="container mx-auto max-w-4xl">
        
        <Link to="/projects" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary mb-8 transition-colors group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        <article className="animate-fade-in-up">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {project.title}
            </h1>
            
            <div className="flex flex-wrap gap-3 mb-8">
              {project.technologies.map(tech => (
                <span key={tech} className="px-3 py-1 bg-slate-800/50 text-slate-300 text-sm font-medium rounded-full border border-slate-700/50 flex items-center gap-1">
                  <Code size={14} className="text-primary/70" /> {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                Live Demo <ExternalLink size={18} />
              </a>
              {project.github && (
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-slate-800 text-white font-semibold rounded-xl hover:bg-slate-700 transition-colors border border-slate-700 flex items-center gap-2"
                >
                  View Code <Github size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl border border-slate-800 relative">
             <div className="absolute inset-0 bg-gradient-to-t from-darker/50 to-transparent pointer-events-none"></div>
             <img src={project.imageUrl} alt={project.title} className="w-full h-auto object-cover max-h-[500px]" />
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 prose prose-invert prose-lg max-w-none">
              {renderContent(project.content)}
            </div>

            {/* Sidebar / Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-card/30 rounded-2xl p-6 border border-slate-800">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <Layers size={20} className="text-primary" /> Project Details
                </h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-slate-500 block mb-1">Role</span>
                    <span className="text-slate-200">Lead Architect & Developer</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">Timeline</span>
                    <span className="text-slate-200">3 Months</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">Status</span>
                    <span className="text-green-400 font-medium bg-green-400/10 px-2 py-0.5 rounded inline-block">Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Separator */}
          <hr className="my-16 border-slate-800" />

          <Newsletter 
            title="Interested in this tech stack?"
            subTitle="I share deep dives on these technologies in my weekly newsletter."
            compact={true}
          />
        </article>
      </div>
    </div>
  );
};

export default ProjectDetail;