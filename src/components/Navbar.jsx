import React, { useState } from "react";
import userLogo from "../assets/image.png";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Project", href: "#project" },
    { label: "Achievements", href: "#achievement" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="w-full bg-gray-800 text-gray-200 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img src={userLogo} className="w-14 h-14 rounded-full" alt="Logo" />
          <h1 className="text-xl font-semibold">Vikas Gupta</h1>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex gap-8 text-lg font-medium">
          {menuItems.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="hover:text-white transition">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* MOBILE + TABLET MENU BUTTON */}
        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* MOBILE/TABLET DROPDOWN MENU */}
      {open && (
        <div className="lg:hidden bg-gray-800 px-6 py-4 space-y-4 text-lg font-medium shadow-lg animate-fadeIn">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block hover:text-white transition"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
