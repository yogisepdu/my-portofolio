"use client";
import Link from "next/link";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 left-0 bg-white/70 backdrop-blur-md z-50 border-b">
      <div className="max-w-5xl mx-auto flex justify-between items-center py-4 px-4">
        <h1 className="text-2xl font-semibold">
          Yosep<span className="text-pink-500">.</span>
        </h1>

        <ul className="hidden md:flex gap-5 text-gray-700">
          <li>
            <a href="#home" className="hover:text-black">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-black">
              About me
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-black">
              Skills
            </a>
          </li>
          <li>
            <a href="#project" className="hover:text-black">
              My Project
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-black">
              Contact me
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-5">
          <DarkModeToggle />
        </div>
      </div>
    </nav>
  );
}
