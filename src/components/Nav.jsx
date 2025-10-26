import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true); // navbar visibility
  const [hoveredNavTitle, setHoveredNavTitle] = useState(false);
  const [hoveredMenuItem, setHoveredMenuItem] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => {
    setOpen(false);
    if (location.pathname === "/") {
      const hero = document.getElementById("hero");
      if (hero) hero.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        const hero = document.getElementById("hero");
        if (hero) hero.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  // Show navbar on hover near top
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!open) {
        if (e.clientY < 50) setVisible(true);
        else setVisible(false);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [open]);

  // Keep navbar visible for 3 seconds after page load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!open) setVisible(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [open]);

  // Toggle menu open/close
  const toggleMenu = () => setOpen((prev) => !prev);

  const menuItems = [
    { name: "Home", path: "/", onClick: goHome },
    { name: "About Me", path: "/aboutme" },
    { name: "Website Development", path: "/website-development" },
    { name: "Content Writing", path: "/content-writing" },
    { name: "Music and Rap", path: "/music-and-rap" },
  ];

  return (
    <nav
      className={`fixed w-full z-30 bg-black/40 backdrop-blur-md border-b border-black transition-transform duration-300 ${
        visible || open ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 h-16">
        {/* Hamburger on far left */}
        <button
          onClick={toggleMenu}
          className="text-white text-3xl p-2 z-40"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

        {/* Center text "Armaan Shukla" */}
        <button
          onClick={goHome}
          className="absolute left-1/2 transform -translate-x-1/2 font-semibold text-2xl pointer-events-auto bbh-sans-hegarty cursor-pointer"
          style={{
            color: hoveredNavTitle ? "#ffb366" : "#ffffff",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={() => setHoveredNavTitle(true)}
          onMouseLeave={() => setHoveredNavTitle(false)}
        >
          Armaan Shukla
        </button>

        {/* Spacer to balance flex */}
        <div className="w-12" />
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="bg-black/70 border-t border-black backdrop-blur-md">
          <div className="max-w-3xl mx-auto p-6 space-y-4 flex flex-col items-start">
            {menuItems.map((item, index) => (
              item.onClick ? (
                <button
                  key={index}
                  onClick={item.onClick}
                  className="block font-semibold text-left bbh-sans-hegarty text-2xl cursor-pointer"
                  style={{
                    color: hoveredMenuItem === index ? "#ffb366" : "#ffffff",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={() => setHoveredMenuItem(index)}
                  onMouseLeave={() => setHoveredMenuItem(null)}
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={index}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="block bbh-sans-hegarty text-2xl cursor-pointer"
                  style={{
                    color: hoveredMenuItem === index ? "#ffb366" : "#ffffff",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={() => setHoveredMenuItem(index)}
                  onMouseLeave={() => setHoveredMenuItem(null)}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}