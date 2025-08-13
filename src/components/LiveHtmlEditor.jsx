// src/components/LiveHtmlEditor.jsx
import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";

export default function LiveHtmlEditor({ initialCode }) {
  const [code, setCode] = useState(initialCode);
  const [srcDoc, setSrcDoc] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSrcDoc(code);
    }, 250);

    return () => clearTimeout(timeout);
  }, [code]);

  return (
    <div className="flex flex-col gap-4">
      {/* Monaco Editor */}
      <div className="rounded-md overflow-hidden border border-gray-700 h-[300px]">
        <Editor
          height="100%"
          defaultLanguage="html"
          value={code}
          onChange={setCode}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>

      {/* Live Preview */}
      <div className="flex flex-col">
        <div className="text-sm font-medium mb-2 text-gray-700">Preview:</div>
        <iframe
          srcDoc={srcDoc}
          title="Live HTML Preview"
          sandbox="allow-scripts allow-same-origin"
          className="w-full h-[300px] rounded-md border border-gray-300 bg-white"
        />
      </div>

      {srcDoc.includes("<script>") && (
        <div className="text-red-500 text-sm mt-2 p-2 bg-red-50 rounded">
          Note: Script execution may be restricted in sandboxed iframes.
        </div>
      )}
    </div>
  );
}
