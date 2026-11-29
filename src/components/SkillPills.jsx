import React from 'react';

export default function SkillPills({ skills, className = '' }) {
  if (!skills || skills.length === 0) return null;

  return (
    <div
      className={`skills-row flex items-center justify-center flex-wrap gap-[0.55rem] ${className}`}
      aria-label="Core Competencies"
    >
      {skills.map((skill, idx) => (
        <span
          key={idx}
          className={`skill-pill inline-block font-sans text-[0.78rem] sm:text-[0.8rem] font-medium py-[0.42rem] px-[1.05rem] rounded-full whitespace-nowrap select-none shadow-[0_4px_15px_rgba(0,0,0,0.08)] transition-all duration-[350ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-default hover:-translate-y-[3px] hover:scale-[1.06] hover:shadow-[0_8px_24px_rgba(0,0,0,0.16)] ${
            skill.variant === 'orange'
              ? 'pill-orange bg-[#ff4b1e] text-white shadow-[0_4px_15px_rgba(255,75,30,0.4)]'
              : 'pill-dark bg-black text-white'
          }`}
        >
          {skill.name}
        </span>
      ))}
    </div>
  );
}
