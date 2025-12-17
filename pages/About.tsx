import React from 'react';
import { Mail, Download, Terminal, Database, Cpu, Cloud } from 'lucide-react';
import { EXPERIENCE, PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  const techStacks = [
    { icon: <Terminal className="text-primary mb-3" size={32} />, title: "Languages", desc: "Python, C++, SQL" },
    { icon: <Cloud className="text-primary mb-3" size={32} />, title: "Cloud", desc: "AWS, GCP, Azure" },
    { icon: <Database className="text-primary mb-3" size={32} />, title: "Data", desc: "Postgres, Spark, Vector DBs" },
    { icon: <Cpu className="text-primary mb-3" size={32} />, title: "AI/ML", desc: "PyTorch, LLMs, Agents" }
  ];

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="container mx-auto max-w-4xl">
        
        {/* Intro */}
        <div className="mb-20 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">About Me</h1>
          <div className="prose prose-invert prose-lg text-slate-400">
            <p className="text-xl leading-relaxed text-slate-300">
              {PERSONAL_INFO.bio}
            </p>
            <p className="mt-4">
              I specialize in bridging the gap between state-of-the-art AI research and production-grade software engineering. 
              My passion lies in making Large Language Models efficient, controllable, and useful for real-world applications.
            </p>
          </div>
          
          <div className="flex gap-4 mt-8">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors">
              <Mail size={18} /> Contact Me
            </a>
            <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 transition-colors border border-slate-700">
              <Download size={18} /> Download CV
            </button>
          </div>
        </div>

        {/* Tech Stack Grid */}
        <div className="mb-20">
           <h2 className="text-2xl font-bold text-white mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>Technical Arsenal</h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {techStacks.map((tech, index) => (
                <div 
                  key={tech.title}
                  className="p-6 bg-card/50 border border-slate-800 rounded-2xl flex flex-col items-center text-center hover:border-primary/50 transition-colors opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${300 + index * 100}ms` }}
                >
                  {tech.icon}
                  <h3 className="font-semibold text-white mb-1">{tech.title}</h3>
                  <p className="text-sm text-slate-400">{tech.desc}</p>
                </div>
              ))}
           </div>
        </div>

        {/* Experience */}
        <div>
           <h2 className="text-2xl font-bold text-white mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '600ms' }}>Professional Journey</h2>
           <div className="space-y-12 border-l-2 border-slate-800 ml-3 pl-8 relative">
             {EXPERIENCE.map((exp, index) => (
               <div 
                  key={exp.id} 
                  className="relative opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${700 + index * 150}ms` }}
               >
                 <div className="absolute -left-[41px] top-0 w-5 h-5 bg-darker border-4 border-primary rounded-full"></div>
                 <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                   <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                   <span className="text-sm font-mono text-primary bg-primary/10 px-2 py-1 rounded">{exp.period}</span>
                 </div>
                 <div className="text-lg text-slate-300 mb-2">{exp.company}</div>
                 <p className="text-slate-400 leading-relaxed max-w-2xl">{exp.description}</p>
               </div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default About;