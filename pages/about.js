import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
export default function About() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto p-6 bg-gray-50 mt-6 rounded-lg shadow">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-gray-700 mb-2">
          I’m Edwin Obisa, a software engineer and Agile Project Manager. I enjoy building software solutions that improve efficiency and create value.
        </p>
        <p className="text-gray-700">
          Skilled in Next.js, Tailwind CSS, Python, and project management. Passionate about learning, collaboration, and delivering high-quality results.
        </p>
      </main>
        <Footer />
    </>
  );
}
