"use client";
import { useState } from "react";
import { Menu, X, MoveRight } from "lucide-react";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Services", id: "#service" },
    { name: "Work", id: "#work" },
    { name: "About", id: "#about" },
    { name: "Review", id: "#review" },
    { name: "Contact", id: "#contact" },
  ];

  return (
    <nav className="bg-white shadow-md lg:!px-15 !py-3.5 !px-5  z-50 !fixed w-full">
      <div className="flex justify-between items-center max-w-7xl mx-auto relative">
        <a
          href="#home"
          className="!no-underline !text-black font-bold text-xl font-semibold"
        >
          Aash<strong className="!text-orange-500  !font-semibold">ish</strong>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:block">
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className="group flex flex-col cursor-pointer w-max"
              >
                <a
                  href={link.id}
                  className="!font-medium !text-gray-600 !no-underline leading-none m-0 p-0 pb-1 group-hover:!text-black"
                >
                  {link.name}
                </a>
                <div className="border-t-2  rounded-xl transition-all duration-300 ease-in-out w-0 group-hover:w-full"></div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <a
            href="#contact"
            className="relative bg-orange-500 text-white font-medium px-4 py-1.5 rounded-2xl !no-underline overflow-hidden group flex items-center gap-1.5 transition-all duration-300 hover:bg-orange-600 hidden md:block"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
            <span className="relative z-10 text-[14px] flex items-center gap-1.5 whitespace-nowrap">
              Hire Me
              <MoveRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg md:hidden transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown Menu */}
      <div
        className={`absolute top-full left-0 w-full bg-white shadow-lg border-t transition-all duration-300 ease-in-out md:hidden overflow-hidden ${
          isOpen
            ? "max-h-[600px] opacity-100 py-4"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-2 px-6 list-none m-0 mb-4">
          {navLinks.map((link) => (
            <li key={link.id} className="w-full">
              <a
                href={link.id}
                onClick={() => setIsOpen(false)}
                className="block !text-gray-600 font-medium py-2 !no-underline hover:!text-black transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <hr className="border-gray-200 my-2" />
        <div className="px-6 pt-2">
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="relative bg-orange-500 text-white font-medium px-4 py-1.5 rounded-2xl !no-underline overflow-hidden group flex items-center gap-1.5 transition-all duration-300 hover:bg-orange-600 w-fit"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
            <span className="relative z-10 text-[14px] flex items-center gap-1.5 whitespace-nowrap">
              Hire Me
              <MoveRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}
