import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-10 border-t bg-white">
      <div className="max-w-3xl mx-auto py-8 text-center space-y-3">
        {/* Contact info */}
        <p className="text-lg font-semibold text-gray-700">
          Contact:{" "}
          <a href="mailto:alex@example.com" className="text-blue-600 hover:underline">
            alex@example.com
          </a>{" "}
          | Phone: +91 9876543210
        </p>

        {/* Social media icons */}
        <div className="flex justify-center gap-6 text-gray-700">
          <a href="https://github.com/alex" target="_blank" rel="noreferrer" className="hover:text-gray-900 transition">
            <FaGithub size={24} />
          </a>
          <a href="https://twitter.com/alex" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition">
            <FaTwitter size={24} />
          </a>
          <a href="https://linkedin.com/in/alex" target="_blank" rel="noreferrer" className="hover:text-blue-700 transition">
            <FaLinkedin size={24} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          Made for <strong>Alex</strong> • Powered by Google Books API • © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
