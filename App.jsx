export default function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 bg-gray-800 shadow-lg">
        <h1 className="text-3xl font-bold text-blue-400">MyPortfolio</h1>
        <div className="space-x-6 text-lg">
          <a href="#home" className="hover:text-blue-400 transition">Home</a>
          <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
          <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
          <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="text-center py-24 px-6">
        <h2 className="text-5xl font-bold mb-4">Hi, I'm <span className="text-blue-400">Jai Sharma</span></h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          A passionate Full Stack Developer building modern web applications with React, Node.js, and cloud technologies.
        </p>
        <button className="mt-8 px-6 py-3 bg-blue-500 hover:bg-blue-600 transition rounded-lg text-lg font-semibold">
          Download Resume
        </button>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-16 px-10 bg-gray-800">
        <h2 className="text-4xl font-bold mb-10 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* CARD 1 */}
          <div className="bg-gray-700 rounded-xl p-6 hover:scale-105 transition transform">
            <h3 className="text-2xl font-semibold mb-3">Portfolio Website</h3>
            <p className="text-gray-300 mb-4">
              A modern animated personal portfolio built with React and Tailwind.
            </p>
            <a className="text-blue-400 hover:underline" href="#">View Project →</a>
          </div>

          {/* CARD 2 */}
          <div className="bg-gray-700 rounded-xl p-6 hover:scale-105 transition transform">
            <h3 className="text-2xl font-semibold mb-3">Secure Email Gateway</h3>
            <p className="text-gray-300 mb-4">
              Email filtering + dashboards using Spring Boot & React.
            </p>
            <a className="text-blue-400 hover:underline" href="#">View Project →</a>
          </div>

          {/* CARD 3 */}
          <div className="bg-gray-700 rounded-xl p-6 hover:scale-105 transition transform">
            <h3 className="text-2xl font-semibold mb-3">API Authentication System</h3>
            <p className="text-gray-300 mb-4">
              JWT token authentication with modern dashboard UI.
            </p>
            <a className="text-blue-400 hover:underline" href="#">View Project →</a>
          </div>

        </div>

      </section>

      {/* SKILLS */}
      <section id="skills" className="py-16 px-10">
        <h2 className="text-4xl font-bold mb-10 text-center">Skills</h2>

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div className="bg-gray-800 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-3">Frontend</h3>
            <p className="text-gray-300">React • TailwindCSS • HTML • CSS • JS</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-3">Backend</h3>
            <p className="text-gray-300">Node.js • Express • Java • Spring Boot</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-3">Tools</h3>
            <p className="text-gray-300">Git • Docker • Postman • AWS</p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 px-10 bg-gray-800 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
        <p className="text-gray-300 mb-6">
          Interested in working together? Let’s talk!
        </p>

        <button className="px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-lg">
          Send Email
        </button>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center bg-gray-900 border-t border-gray-700">
        © 2025 Jai Sharma — All Rights Reserved
      </footer>

    </div>
  );
}
