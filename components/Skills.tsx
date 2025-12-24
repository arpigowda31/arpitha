
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <div className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Technical Skills</h2>
          <p className="text-slate-600 text-lg">My toolkit for building modern applications and solving complex problems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <div key={cat} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-indigo-600 mb-6 flex items-center">
                {cat}
              </h3>
              <ul className="space-y-4">
                {SKILLS.filter(s => s.category === cat).map((skill) => (
                  <li key={skill.name} className="flex items-center justify-between group">
                    <span className="text-slate-700 font-medium group-hover:text-indigo-600 transition-colors">{skill.name}</span>
                    <div className="w-1.5 h-1.5 bg-slate-200 rounded-full group-hover:bg-indigo-400 group-hover:scale-125 transition-all"></div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
