
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-3 left-30 z-50 w-4/5 rounded-4xl border-b  backdrop-blur-sm   transition-colors duration-300 ${
        isDark
          ? "border-white/25 bg-black/50"
          : "border-black/30 bg-white/40"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a
          href="#home"
          className={`text-2xl font-bold ${
            isDark ? "text-white" : "text-neutral-900"
          }`}
        >
          M<span className={isDark ? "text-lime-400" : "text-[#FF4D0D]"}>.</span>SASRAN
        </a>

        <div className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm transition  ${
                isDark
                  ? "text-gray-200 hover:bg-lime-400 p-2 rounded-full hover:text-black"
                  : "text-neutral-600 hover:text-[#FF4D0D] p-2 rounded-full hover:bg-[#FF4D0D]/10"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={`rounded-full border p-2.5 transition ${
              isDark
                ? "border-white/20 text-lime-400 hover:bg-white/10"
                : "border-black/10 text-[#FF4D0D] hover:bg-black/5"
            }`}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <a
            href="#contact"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              isDark
                ? "bg-lime-400 text-black hover:bg-lime-300"
                : "bg-[#FF4D0D] text-white hover:bg-[#e6440b]"
            }`}
          >
            Let's Talk ↗
          </a>

        </div>
      </div>
    </motion.nav>
  );
}
