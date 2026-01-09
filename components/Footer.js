export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} Edwin Obisa. All rights reserved.</p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href="https://linkedin.com/in/edwin-obisa-798975217/" target="_blank" className="hover:text-blue-400 transition">LinkedIn</a>
          <a href="https://github.com/edwin-8703" target="_blank" className="hover:text-blue-400 transition">GitHub</a>
          <a href="mailto:edwin@example.com" className="hover:text-blue-400 transition">Email</a>
        </div>
      </div>
    </footer>
  );
}
