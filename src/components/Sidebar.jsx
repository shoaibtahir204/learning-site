// src/components/Sidebar.js
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import ContentMap from "./ContentMap";

export default function Sidebar({ resource }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubtopic, setActiveSubtopic] = useState(null);

  const topics = {
    html:[
  "Introduction",
  "HTML Basic",
  "HTML Elements",
  "HTML Attributes",
  "HTML Headings",
  "HTML Paragraphs",
  "HTML Styles",
  "HTML Formatting",
  "HTML Quotations",
  "HTML Comments",
  "HTML Colors",
  "HTML CSS",
  "HTML Links",
  "HTML Images",
  "HTML Favicon",
  "HTML Page Title",
  "HTML Tables",
  "HTML Lists",
  "HTML Block & Inline",
  "HTML Div",
  "HTML Classes",
  "HTML Id",
  "HTML Iframes",
  "HTML JavaScript",
  "HTML File Paths",
  "HTML Head",
  "HTML Layout",
  "HTML Responsive",
  "HTML Computercode",
  "HTML Semantics",
  "HTML Style Guide",
  "HTML Entities",
  "HTML Symbols",
  "HTML Emojis",
  "HTML Charsets",
  "HTML URL Encode",
  "HTML vs. XHTML",

  // Forms
  "HTML Forms",
  
],
    css: [],
    javascript: [],
    react: [],
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-gray-900 text-white w-64 p-5 shadow-lg
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        z-40
        `}
      >
        {/* Header with close icon */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold">{resource.toUpperCase()} Topics</h3>
          <FaTimes
            size={22}
            className="cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        </div>

        {/* Topics List */}
        <ul className="space-y-2 overflow-y-auto max-h-[calc(100vh-80px)]">
          {topics[resource].map((topic) => (
            <li
              key={topic}
              onClick={() => setActiveSubtopic(topic)}
              className={`cursor-pointer px-4 py-2 rounded-md transition-all duration-200 ${
                topic === activeSubtopic
                  ? "bg-blue-500 text-white shadow-md"
                  : "hover:bg-gray-700"
              }`}
            >
              {topic}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main content */}
      <main
        className={`flex-1 p-6 transition-margin duration-300 ease-in-out
        ${isOpen ? "ml-64" : "ml-0"}`}
      >
        {/* Show FaBars only when sidebar is closed */}
        {!isOpen && (
          <FaBars
            size={22}
            className="cursor-pointer mb-4"
            onClick={() => setIsOpen(true)}
          />
        )}

        {/* Show content for the active subtopic */}
        <div>
          {activeSubtopic ? (
            ContentMap[resource][activeSubtopic] || (
              <p>Content not found for this topic.</p>
            )
          ) : (
            <p>Please select a topic from the sidebar.</p>
          )}
        </div>
      </main>
    </div>
  );
}
