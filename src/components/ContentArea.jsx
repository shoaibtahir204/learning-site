import React, { useState, useRef, useEffect } from "react";

const contentData = {
  html: {
    Introduction: (
      <>
        <h3 className="text-xl font-semibold mb-2">HTML Introduction</h3>
        <p>
          HTML is the standard markup language used to create web pages.
        </p>

        <h4 className="font-semibold mt-4">What is HTML?</h4>
        <ul className="list-disc ml-6 space-y-1">
          <li>HTML stands for Hyper Text Markup Language.</li>
          <li>It is the standard language for creating web pages.</li>
          <li>HTML describes the structure of a web page.</li>
          <li>HTML consists of a series of elements.</li>
          <li>Elements tell the browser how to display the content.</li>
          <li>They label content such as headings, paragraphs, links, and more.</li>
        </ul>

        <h4 className="font-semibold mt-4">A Simple HTML Document</h4>
        <p>Example:</p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-md overflow-x-auto">
          <code>{`<!DOCTYPE html>
<html>
<head>
<title>Page Title</title>
</head>
<body>

<h1>My First Heading</h1>
<p>My first paragraph.</p>

</body>
</html>`}</code>
        </pre>

        <h4 className="font-semibold mt-4">Example Explained</h4>
        <ul className="list-disc ml-6 space-y-1">
          <li><code>&lt;!DOCTYPE html&gt;</code> declares this is an HTML5 document.</li>
          <li><code>&lt;html&gt;</code> is the root element of the page.</li>
          <li><code>&lt;head&gt;</code> contains meta-information like the title.</li>
          <li><code>&lt;title&gt;</code> sets the title shown in browser tab.</li>
          <li><code>&lt;body&gt;</code> holds all visible content.</li>
          <li><code>&lt;h1&gt;</code> defines a main heading.</li>
          <li><code>&lt;p&gt;</code> defines a paragraph.</li>
        </ul>

        <h4 className="font-semibold mt-4">What is an HTML Element?</h4>
        <p>
          An HTML element is made up of a start tag, content, and an end tag:
        </p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-md overflow-x-auto">
          <code>{`<tagname> Content goes here... </tagname>`}</code>
        </pre>
        <p>Example:</p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-md overflow-x-auto">
          <code>{`<h1>My First Heading</h1>
<p>My first paragraph.</p>`}</code>
        </pre>

        <p>
          Note: Some elements are <strong>empty elements</strong> without content or end tags, such as <code>&lt;br&gt;</code> for line breaks.
        </p>

        {/* New detailed HTML Editor tutorial content added here */}

        <h3 className="text-xl font-semibold mt-8 mb-3">HTML Editors</h3>
        <p>A simple text editor is all you need to learn HTML.</p>

        <h4 className="font-semibold mt-4">Learn HTML Using Notepad or TextEdit</h4>
        <p>
          Web pages can be created and modified by using professional HTML editors.
          However, for learning HTML we recommend a simple text editor like Notepad (PC) or TextEdit (Mac).
        </p>
        <p>We believe that using a simple text editor is a good way to learn HTML.</p>

        <h4 className="font-semibold mt-4">Follow the steps below to create your first web page with Notepad or TextEdit.</h4>

        <h5 className="font-semibold mt-4">Step 1: Open Notepad (PC)</h5>
        <p>
          <strong>Windows 8 or later:</strong><br />
          Open the Start Screen (the window symbol at the bottom left on your screen). Type Notepad.
        </p>
        <p>
          <strong>Windows 7 or earlier:</strong><br />
          Open Start &gt; Programs &gt; Accessories &gt; Notepad
        </p>

        <h5 className="font-semibold mt-4">Step 1: Open TextEdit (Mac)</h5>
        <p>
          Open Finder &gt; Applications &gt; TextEdit
        </p>
        <p>Also change some preferences to get the application to save files correctly:</p>
        <ul className="list-disc ml-6 space-y-1">
          <li>In Preferences &gt; Format &gt; choose <em>"Plain Text"</em></li>
          <li>Then under <em>"Open and Save"</em>, check the box that says <em>"Display HTML files as HTML code instead of formatted text"</em>.</li>
          <li>Then open a new document to place the code.</li>
        </ul>

        <h5 className="font-semibold mt-4">Step 2: Write Some HTML</h5>
        <p>Write or copy the following HTML code into Notepad or TextEdit:</p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-md overflow-x-auto">
          <code>{`<!DOCTYPE html>
<html>
<body>

<h1>My First Heading</h1>

<p>My first paragraph.</p>

</body>
</html>`}</code>
        </pre>

        <h5 className="font-semibold mt-4">Step 3: Save the HTML Page</h5>
        <p>
          Save the file on your computer. Select File &gt; Save as in the Notepad menu.
        </p>
        <p>
          Name the file <code>index.htm</code> and set the encoding to UTF-8 (which is the preferred encoding for HTML files).
        </p>
        <p>
          <em>Tip:</em> You can use either <code>.htm</code> or <code>.html</code> as file extension. There is no difference; it is up to you.
        </p>

        <h5 className="font-semibold mt-4">Step 4: View the HTML Page in Your Browser</h5>
        <p>
          Open the saved HTML file in your favorite browser (double click on the file, or right-click and choose "Open with").
        </p>
        <p>The result will look much like this:</p>

        <h4 className="font-semibold mt-6">W3Schools Online Editor - "Try it Yourself"</h4>
        <p>
          With our free online editor, you can edit the HTML code and view the result in your browser.
        </p>
        <p>
          It is the perfect tool when you want to test code fast. It also has color coding and the ability to save and share code with others.
        </p>

        <pre className="bg-gray-900 text-green-400 p-4 rounded-md overflow-x-auto">
          <code>{`<!DOCTYPE html>
<html>
<head>
<title>Page Title</title>
</head>
<body>

<h1>This is a Heading</h1>
<p>This is a paragraph.</p>

</body>
</html>`}</code>
        </pre>

        <HtmlPlayground />
      </>
    ),

    Tags: (
      <>
        <p>HTML tags are the basic units of HTML that define elements and structure.</p>
        <ul>
          <li><code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code> define headings</li>
          <li><code>&lt;p&gt;</code> defines a paragraph</li>
          <li><code>&lt;a&gt;</code> defines a hyperlink</li>
          <li>And many more...</li>
        </ul>
      </>
    ),
     
    Forms: <p>HTML forms allow user input and interaction through inputs, selects, buttons, and more.</p>,

    Tables: <p>HTML tables display tabular data with rows and columns using <code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;td&gt;</code>, etc.</p>,
  },

  css: {
    Selectors: <p>CSS selectors are patterns used to select and style elements.</p>,
    Flexbox: <p>Flexbox is a layout model for aligning elements in one dimension.</p>,
    Grid: <p>Grid is a powerful layout system for two-dimensional layout.</p>,
    Animations: <p>CSS animations add movement to your elements.</p>,
  },
};

function HtmlPlayground() {
  const defaultCode = `<!DOCTYPE html>
<html>
<head>
<title>Page Title</title>
</head>
<body>

<h1>My First Heading</h1>
<p>My first paragraph.</p>

</body>
</html>`;

  const [code, setCode] = useState(defaultCode);
  const iframeRef = useRef(null);

  const runCode = () => {
    const doc = iframeRef.current.contentDocument;
    doc.open();
    doc.write(code);
    doc.close();
  };

  useEffect(() => {
    runCode();
  }, []);

  const resetCode = () => {
    setCode(defaultCode);
    runCode();
  };

  return (
    <div className="mt-6 border rounded-lg overflow-hidden shadow-lg">
      <h4 className="bg-gray-800 text-white px-4 py-2 font-semibold">Try it yourself:</h4>

      <textarea
        className="w-full h-40 font-mono text-sm p-3 bg-gray-900 text-green-400 focus:outline-none resize-none"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck="false"
      />

      <div className="flex space-x-4 p-3 bg-gray-700">
        <button
          onClick={runCode}
          className="px-4 py-1 bg-blue-600 rounded text-white hover:bg-blue-700 transition"
        >
          Run
        </button>
        <button
          onClick={resetCode}
          className="px-4 py-1 bg-red-600 rounded text-white hover:bg-red-700 transition"
        >
          Reset
        </button>
      </div>

      <div className="border-t h-64 mt-2">
        <iframe
          title="HTML Preview"
          ref={iframeRef}
          sandbox="allow-scripts allow-same-origin"
          className="w-full h-full"
          style={{ backgroundColor: "white" }}
        />
      </div>
    </div>
  );
}

export default function ContentArea({ resource, subtopic }) {
  const content = contentData[resource]?.[subtopic] || (
    <p>No content available for this topic.</p>
  );

  return (
    <div className="flex-1 p-6 overflow-auto">
      <h2 className="text-2xl font-bold mb-4">
        {resource.toUpperCase()} - {subtopic}
      </h2>
      <div className="text-gray-700">{content}</div>
    </div>
  );
}
