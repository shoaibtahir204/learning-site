// src/components/ResourcePage.jsx
import React from "react";
import Sidebar from "./Sidebar";

export default function ResourcePage({ resource }) {
  return (
    <div>
      <Sidebar resource={resource} />
    </div>
  );
}
