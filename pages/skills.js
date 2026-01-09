import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const skills = ["Next.js", "Tailwind CSS", "React", "Python", "Agile Project Management", "Data Analysis"];

export default function Skills() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto p-6 mt-6 bg-gray-50 rounded-lg shadow">
        <h2 className="text-3xl font-bold mb-4">Skills</h2>
        <ul className="flex flex-wrap gap-4">
          {skills.map((skill, idx) => (
            <li
              key={idx}
              className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium"
            >
              {skill}
            </li>
          ))}
        </ul>
      </main>
        <Footer />
    </>
  );
}
