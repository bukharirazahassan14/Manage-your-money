"use client";
import { Cpu, Sun, Moon } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <header className="fixed w-full top-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 transition-all duration-300 dark:bg-black/20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-[20%] w-3 h-3 bg-cyan-400 rounded-full animate-pulse-slow glow-dot"></div>
        <div className="absolute top-[30%] left-[70%] w-2 h-2 bg-cyan-300 rounded-full animate-float glow-dot"></div>
        <div className="absolute bottom-[25%] right-[15%] w-2 h-2 bg-cyan-500 rounded-full animate-pulse-slow glow-dot"></div>
        <div
          className="absolute top-[10%] right-[40%] w-2 h-2 bg-cyan-400 rounded-full animate-float glow-dot"
          style={{ animationDelay: "1.5s" }}
        ></div>
      </div>

      <nav className="relative max-w-7xl mx-auto flex items-center justify-between px-6 py-4 text-white">
        <div className="flex items-center gap-2 group">
          <div className="p-2 bg-gradient-to-br from-cyan-500/40 to-cyan-700/40 rounded-2xl transition-transform duration-300 group-hover:rotate-6">
            <Cpu className="w-6 h-6 text-cyan-400" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            SaaS<span className="text-cyan-400">Brand</span>
          </h1>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium mx-auto">
          {[
            ["Overview", "#overview"],
            ["Features", "#features"],
            ["How It Works", "#howitworks"],
            ["Reviews", "#reviews"],
            ["Insights", "#insights"],
             ["Pricing", "#pricing"],
            ["Contact Us", "#contact"],
          ].map(([name, link]) => (
            <li key={name}>
              <a href={link} className="relative px-1 py-2 transition group">
                <span className="relative z-10 group-hover:text-cyan-400 transition">
                  {name}
                </span>
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 transition"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-cyan-400" />
            )}
          </button>
          <a
            href="#contact"
            className="bg-cyan-500 text-black px-4 py-2 rounded-full font-semibold hover:bg-cyan-400 transition-all shadow-md hover:shadow-cyan-500/20"
          >
            Let’s Talk
          </a>
        </div>
      </nav>
    </header>
  );
}
