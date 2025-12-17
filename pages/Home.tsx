import React from 'react';
import { Github, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import DigitalFace from '../components/DigitalFace';
import Newsletter from '../components/Newsletter';
import { PERSONAL_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto max-w-6xl px-6 min-h-[calc(100vh-4rem)] flex items-center">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-16 w-full">
          
          {/* Text Content with Backdrop for Readability */}
          <div className="flex-1 relative z-20 opacity-0 animate-fade-in-up">
             <div className="p-8 md:p-10 rounded-3xl bg-[#020617]/70 backdrop-blur-md border border-slate-800/50 shadow-2xl">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Open to Collaborations
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
                  I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 animate-gradient-x pb-2">{PERSONAL_INFO.name}</span>
                </h1>
                <h2 className="text-2xl md:text-3xl text-slate-300 font-light mb-6">
                  Generative AI Data Scientist
                </h2>
                
                <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
                  {PERSONAL_INFO.tagline} {PERSONAL_INFO.bio}
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <Link 
                    to="/projects"
                    className="px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2 group"
                  >
                    View Projects
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link 
                     to="/about"
                    className="px-8 py-3 border border-slate-600 text-slate-200 font-semibold rounded-full hover:bg-slate-800 transition-colors"
                  >
                    About Me
                  </Link>
                </div>

                <div className="flex items-center gap-6 text-slate-500">
                  <a href={PERSONAL_INFO.socials.github} className="hover:text-white transition-colors transform hover:scale-110"><Github size={24}/></a>
                  <a href={PERSONAL_INFO.socials.linkedin} className="hover:text-white transition-colors transform hover:scale-110"><Linkedin size={24}/></a>
                  <a href={PERSONAL_INFO.socials.twitter} className="hover:text-white transition-colors transform hover:scale-110"><Twitter size={24}/></a>
                </div>
             </div>
          </div>

          {/* 3D Holographic Face */}
          <div className="flex-1 flex justify-center items-center w-full md:w-auto relative z-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <DigitalFace />
          </div>

        </div>
      </div>
      
      {/* Newsletter Section */}
      <Newsletter />
    </div>
  );
};

export default Home;