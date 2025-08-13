import React, { useState } from "react";

export default function Navbar({
  mode,
  activePage,
  setActivePage,
  activeResource,
  setActiveResource,
  goHome,
  setMode
}) {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMenu = ["Home", "About", "Contact", "Get Started"];
  const resourceMenu = ["Home", "HTML", "CSS", "JavaScript", "React"];

  const handleClick = (item) => {
    if (mode === "default") {
      if (item === "Get Started") {
        setMode("resources");
        setActiveResource("html");
      } else {
        setActivePage(item.toLowerCase());
      }
    } else {
      if (item === "Home") {
        goHome();
      } else {
        setActiveResource(item.toLowerCase());
      }
    }
    setIsOpen(false); // Close menu on mobile after click
  };

  const menuItems = mode === "default" ? defaultMenu : resourceMenu;

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer " onClick={goHome}>
            <img
              src="/images/logo.png" 
              alt="Logo"
              className="h-10 w-auto rounded-2xl"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            {menuItems.map((item) => (
              <span
                key={item}
                onClick={() => handleClick(item)}
                className={`cursor-pointer px-3 py-1 rounded-lg transition ${
                  mode === "default"
                    ? activePage === item.toLowerCase()
                      ? "bg-blue-500 text-white"
                      : "hover:bg-blue-100"
                    : activeResource === item.toLowerCase()
                    ? "bg-blue-500 text-white"
                    : "hover:bg-blue-100"
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-600 hover:bg-gray-200 focus:outline-none"
            >
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 py-3 space-y-1">
            {menuItems.map((item) => (
              <span
                key={item}
                onClick={() => handleClick(item)}
                className={`block cursor-pointer px-3 py-2 rounded-lg transition ${
                  mode === "default"
                    ? activePage === item.toLowerCase()
                      ? "bg-blue-500 text-white"
                      : "hover:bg-blue-100"
                    : activeResource === item.toLowerCase()
                    ? "bg-blue-500 text-white"
                    : "hover:bg-blue-100"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
