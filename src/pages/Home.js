import React, { useState } from 'react';

export default function Home() {
  const [flipped, setFlipped] = useState({});

  const skills = [
    { id: 1, title: 'JavaScript', details: 'ES6+, async/await, DOM manipulation, and modern tooling.' },
    { id: 2, title: 'React', details: 'Functional components, Hooks, Router, and component-driven design.' },
    { id: 3, title: 'Node.js', details: 'Building REST APIs with Express, npm scripts, and backend fundamentals.' },
    { id: 4, title: 'Tailwind CSS', details: 'Utility-first styling, responsive layouts, and design systems.' },
    { id: 5, title: 'Python', details: 'Loops,Slicing,numpy,matlopib.' },
    { id: 6, title: 'C++', details: 'basics like loops and data structures stacks linked list' },
  ];

  const toggle = (id) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-5xl mx-auto mt-12 px-4">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Photo panel */}
        <div className="w-full md:w-1/3 text-center md:text-left">
          
          <img
            src="/photo.jpg"
            alt="Dharam Shah"
            className="w-48 h-48 rounded-full mx-auto md:mx-0 object-cover border-4 border-gray-200 shadow-lg"
          />

          <h1 className="font-bold text-3xl mt-4 text-gray-900 dark:text-gray-100">Dharam Shah</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Aspiring developer — web technologies, IoT, and creative problem solving.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
             <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded"></code> 
          </p>
        </div>

        {/* Flashcards panel */}
        <div className="w-full md:w-2/3">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Skills</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.id}
                onClick={() => toggle(skill.id)}
                role="button"
                aria-expanded={!!flipped[skill.id]}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggle(skill.id); }}
                className="cursor-pointer select-none p-5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transform transition-transform duration-200 hover:scale-[1.02]"
              >
                {!flipped[skill.id] ? (
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">{skill.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Click to view details</p>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">{skill.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{skill.details}</p>
                    <p className="mt-3 text-xs text-gray-400">Click to hide</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center mt-12 text-gray-500 dark:text-gray-400">
        <p>Explore projects and learn more <a href="/about" className="text-blue-600 hover:underline">about me</a>.</p>
      </div>
    </div>
  );
}