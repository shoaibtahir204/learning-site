import React from "react";

export default function AboutMe() {
  return (
    <section className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-wide">
          About Me
        </h2>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10">
          Hi, I’m Shoaib — a passionate <span className="text-blue-400 font-semibold">Frontend Web Developer</span> 
          <span className="p-1">who loves turning ideas into interactive and user-friendly digital experiences.  
          My journey started with simple HTML pages, and now I craft modern, responsive, and 
          performance-focused web applications using</span> <span className="text-green-400 font-semibold">React.js</span>, 
          <span className="text-yellow-400 font-semibold"> Tailwind CSS</span>, and other cutting-edge tools.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 text-left">
          <div className="p-6 bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold mb-2 text-blue-400">💡 What I Do</h3>
            <p className="text-gray-300">
              I build responsive, accessible, and visually appealing websites that provide 
              a seamless experience across devices.
            </p>
          </div>

          <div className="p-6 bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold mb-2 text-green-400">🚀 My Goal</h3>
            <p className="text-gray-300">
              To create impactful digital products that inspire and solve real-world problems.
            </p>
          </div>

          <div className="p-6 bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold mb-2 text-yellow-400">📚 Skills</h3>
            <p className="text-gray-300">
              HTML, CSS, JavaScript, React.js, Tailwind CSS, Git, Responsive Design.
            </p>
          </div>

          <div className="p-6 bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold mb-2 text-pink-400">🤝 Collaboration</h3>
            <p className="text-gray-300">
              I enjoy working with teams, sharing ideas, and contributing to open-source projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
