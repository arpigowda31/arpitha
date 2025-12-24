
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-indigo-50 opacity-50 rounded-bl-[100px]"></div>
      <div className="absolute -top-10 left-10 -z-10 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-30"></div>
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="lg:w-3/5">
            <span className="inline-block py-1 px-3 mb-4 text-sm font-semibold text-indigo-600 bg-indigo-100 rounded-full tracking-wide">
              {PERSONAL_INFO.title}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-6">
              Hi, I'm <span className="text-indigo-600">{PERSONAL_INFO.name}</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.objective}
            </p>
            
            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all hover:-translate-y-1 flex items-center"
              >
                Get in Touch
              </a>
              <a 
                href="resume.pdf" 
                download
                className="px-8 py-4 bg-slate-800 text-white font-semibold rounded-lg shadow-lg shadow-slate-200 hover:bg-slate-900 transition-all hover:-translate-y-1 flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Resume
              </a>
              
              <div className="flex items-center gap-4 ml-2">
                <a 
                  href={PERSONAL_INFO.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white border border-slate-200 text-slate-700 rounded-full hover:text-indigo-600 hover:border-indigo-400 transition-all hover:-translate-y-1 shadow-sm"
                  title="GitHub Profile"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a 
                  href={PERSONAL_INFO.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white border border-slate-200 text-slate-700 rounded-full hover:text-indigo-600 hover:border-indigo-400 transition-all hover:-translate-y-1 shadow-sm"
                  title="LinkedIn Profile"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="mt-16 flex items-center space-x-6 text-slate-400">
              <div className="flex items-center space-x-2">
                <span className="h-px w-8 bg-slate-300"></span>
                <span className="text-sm font-medium tracking-widest uppercase">Based in {PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:w-2/5 relative">
            <div className="relative z-10 w-full max-w-md mx-auto">
              {/* Main Image Container */}
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-indigo-200 border-8 border-white group">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" 
                  alt="Web Development Workspace" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              {/* Floating Element 1 - Code Badge */}
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce shadow-indigo-100 hidden md:flex">
                <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Status</p>
                  <p className="text-sm font-bold text-slate-800">Available to Work</p>
                </div>
              </div>

              {/* Floating Element 2 - Experience Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 shadow-indigo-100 hidden md:flex">
                <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Passion</p>
                  <p className="text-sm font-bold text-slate-800">Modern Web Design</p>
                </div>
              </div>

              {/* Decorative behind image */}
              <div className="absolute -inset-4 bg-indigo-600 rounded-3xl -rotate-6 -z-10 opacity-10 group-hover:rotate-0 transition-transform"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
