import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const projects = [
  { title: "Portfolio Website", description: "My personal portfolio built with Next.js & Tailwind CSS" },
  { title: "Project Tracker", description: "A tool to track projects and progress using Agile methodology" },
  { title: "Data Dashboard", description: "Interactive dashboard displaying real-time project metrics" },
];

export default function Projects() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto p-6 mt-6">
        <h2 className="text-3xl font-bold mb-6">My Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="p-6 bg-white rounded-lg shadow hover:shadow-xl hover:scale-105 transform transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
              <p className="text-gray-600">{proj.description}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
