"use client";
import { Menu, Store, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menu = [
    { id: 1, name: "Furniture", link: "furniture" },
    { id: 2, name: "Shop", link: "shop" },
    { id: 3, name: "About Us", link: "about" },
    { id: 4, name: "Contact", link: "contact" },
  ];

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setOpen(false);
  };
  return (
    <div className="bg-black relative border-b border-white/10 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between text-gray-50">
        <p className="text-2xl font-bold leading-tight tracking-tight">Panto</p>

        <div className="hidden md:block">
          <div className="flex items-center justify-center gap-2 text-sm">
            {menu.map((m) => (
              <div
                key={m.id}
                onClick={() => scrollToSection(m.link)}
                className="hover:bg-white px-4 py-1.5 rounded-full hover:text-black font-medium cursor-pointer transition-colors duration-300"
              >
                <p>{m.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-5">
          <button type="button" aria-label="Store" className="cursor-pointer">
            <Store size={20} />
          </button>

          <button className="md:hidden">
            {open ? (
              <X size={22} onClick={() => setOpen(false)} />
            ) : (
              <Menu size={22} onClick={() => setOpen(true)} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden absolute inset-x-0 top-full z-40 bg-black border-b border-white/10 overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col text-white px-6 py-6 gap-1">
          {menu.map((m, i) => (
            <p
              key={m.id}
              onClick={() => setOpen(false)}
              className="w-full text-center py-3 text-sm font-medium tracking-wide cursor-pointer rounded-xl hover:bg-white hover:text-black transition-colors duration-300"
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
            >
              {m.name}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
