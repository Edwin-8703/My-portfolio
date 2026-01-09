import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center h-screen bg-gray-100 text-center px-4">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">
          Hello, I'm Edwin
        </h1>
        <p className="text-xl text-gray-700 mb-6">
          Software Engineer | Agile Project Manager | Web Developer
        </p>
        <a
          href="/projects"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition"
        >
          See My Work
        </a>
      </main>
        <Footer />
    </>
  );
}
