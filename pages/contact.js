import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto p-6 mt-6 bg-gray-50 rounded-lg shadow">
        <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
        <p className="text-gray-700 mb-4">You can reach me at:</p>
        <ul className="space-y-2">
          <li>Email: <a href="mailto:edwin@example.com" className="text-blue-600 hover:underline">edwin@example.com</a></li>
          <li>LinkedIn: <a href="https://linkedin.com/in/edwin-obisa-798975217/" className="text-blue-600 hover:underline">linkedin.com/in/edwin</a></li>
          <li>GitHub: <a href="https://github.com/edwin-8703" className="text-blue-600 hover:underline">github.com/edwin</a></li>
        </ul>
      </main>
        <Footer />
    </>
  );
}
