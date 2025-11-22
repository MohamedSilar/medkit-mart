import React from 'react';
import { Linkedin, Mail } from 'lucide-react';
import { DEVELOPERS } from '../constants';

const Team: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-200" id="team">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Team Behind <span className="text-brand-600">MedKit</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {DEVELOPERS.map((dev, index) => (
            <div key={index} className="flex flex-col items-center bg-white rounded-[2rem] p-10 shadow-[0_10px_40px_rgb(0,0,0,0.05)] border border-gray-100 hover:shadow-[0_20px_50px_rgb(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
              {/* Avatar */}
              <div className="w-32 h-32 bg-brand-50 rounded-full flex items-center justify-center mb-8 shadow-inner">
                <span className="text-4xl font-medium text-brand-600 tracking-widest">{dev.initials}</span>
              </div>
              
              {/* Info */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">{dev.name}</h3>
              <p className="text-brand-600 font-medium text-sm mb-8 uppercase tracking-widest">
                {dev.role}
              </p>

              {/* Socials */}
              <div className="flex flex-col gap-5 w-full items-center">
                <a 
                  href={dev.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#0077b5] transition-colors transform hover:scale-110"
                >
                  <Linkedin size={32} />
                </a>
                
                <div className="bg-gray-50 w-full py-4 px-6 rounded-2xl flex items-center justify-center gap-3 text-gray-600 group hover:bg-brand-50 transition-colors cursor-default">
                   <Mail size={20} className="text-gray-400 group-hover:text-brand-500 transition-colors" />
                   <span className="text-sm md:text-base font-medium text-gray-600">{dev.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;