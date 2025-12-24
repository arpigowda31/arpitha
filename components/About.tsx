
import React from 'react';
import { EDUCATION, CERTIFICATIONS, STRENGTHS, LANGUAGES } from '../constants';

const About: React.FC = () => {
  return (
    <div className="py-24 container mx-auto px-4 md:px-8">
      <div className="flex flex-col md:flex-row gap-16">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 border-l-4 border-indigo-600 pl-4">Education</h2>
          <div className="space-y-8">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:w-3 before:h-3 before:bg-indigo-600 before:rounded-full after:content-[''] after:absolute after:left-[5px] after:top-6 after:w-[2px] after:h-[calc(100%-20px)] after:bg-slate-200">
                <h3 className="text-xl font-bold text-slate-800">{edu.degree}</h3>
                <p className="text-indigo-600 font-medium mb-2">{edu.institution}</p>
                <div className="flex justify-between text-slate-500 text-sm">
                  <span>{edu.year}</span>
                  <span className="font-bold text-slate-700">{edu.score}</span>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mt-16 mb-8 border-l-4 border-indigo-600 pl-4">Certifications</h2>
          <div className="grid grid-cols-1 gap-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-lg flex items-center space-x-4">
                <div className="p-2 bg-indigo-100 rounded text-indigo-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{cert.title}</h4>
                  <p className="text-sm text-slate-500">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 border-l-4 border-indigo-600 pl-4">Personal Strengths</h2>
          <div className="grid grid-cols-2 gap-4">
            {STRENGTHS.map((strength, idx) => (
              <div key={idx} className="group p-6 border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-50 transition-all">
                <p className="font-semibold text-slate-800 flex items-center">
                  <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                  {strength}
                </p>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mt-16 mb-8 border-l-4 border-indigo-600 pl-4">Languages</h2>
          <div className="flex flex-wrap gap-4">
            {LANGUAGES.map((lang, idx) => (
              <span key={idx} className="px-6 py-3 bg-slate-100 text-slate-700 rounded-full font-medium border border-slate-200">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
