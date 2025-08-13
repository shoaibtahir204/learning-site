// src/components/ContentMap.js
import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { FaCopy, FaCheck } from "react-icons/fa";

function LiveHtmlEditor({ initialCode, height = 300 }) {
  const [code, setCode] = useState(initialCode);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="flex justify-between items-center">
        <h4 className="font-semibold">Editable Example:</h4>
        <button 
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors"
        >
          {copied ? <><FaCheck /> Copied!</> : <><FaCopy /> Copy Code</>}
        </button>
      </div>
      
      <div 
        className="rounded-md overflow-hidden border border-gray-700" 
        style={{ height: `${height}px` }}
      >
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
            scrollbar: {
              alwaysConsumeMouseWheel: true,  // Fixes scroll behavior
              vertical: 'visible',
              horizontal: 'visible'
            }
          }}
        />
      </div>
    </div>
  );
}

const ContentMap = {
  html: {
    Introduction: (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Introduction</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML (HyperText Markup Language) is the standard markup language for creating web pages. 
            It provides the structural foundation for all content on the web.
          </p>
          
          <h4 className="font-semibold mt-6">Key Concepts:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>HyperText:</strong> Text containing links to other resources</li>
            <li><strong>Markup:</strong> Annotated text with tags defining structure</li>
            <li><strong>Elements:</strong> Building blocks defined by tags</li>
            <li><strong>Attributes:</strong> Additional information about elements</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Basic Document Structure:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <title>My First Web Page</title>
</head>
<body>
  <h1>Welcome to HTML</h1>
  <p>This is a paragraph of text.</p>
</body>
</html>`}
          />
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
            <p><strong>Pro Tip:</strong> All HTML documents must start with <code className="bg-gray-100 px-1 rounded">{"<!DOCTYPE html>"}</code> to ensure modern rendering.</p>
          </div>
        </div>
      </>
    ),

    "HTML Basic": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Basics</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML documents consist of nested elements that define the structure of a web page. 
            Let's explore the fundamental building blocks.
          </p>
          
          <h4 className="font-semibold mt-6">Core Elements:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Headings</h5>
              <p>Define hierarchical sections with <code className="bg-gray-100 px-1 rounded">{'<h1>'}</code> to <code className="bg-gray-100 px-1 rounded">{'<h6>'}</code></p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Paragraphs</h5>
              <p>Text content wrapped in <code className="bg-gray-100 px-1 rounded">{'<p>'}</code> tags</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Links</h5>
              <p>Create hyperlinks with <code className="bg-gray-100 px-1 rounded">{'<a href="...">'}</code></p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Images</h5>
              <p>Embed with <code className="bg-gray-100 px-1 rounded">{'<img src="..." alt="...">'}</code></p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Basic Page Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <title>Basic HTML Page</title>
</head>
<body>
  <h1>Main Heading</h1>
  <p>This is a paragraph with a <a href="https://example.com">link</a>.</p>
  <img src="https://via.placeholder.com/150" alt="Placeholder Image">
  
  <h2>Secondary Heading</h2>
  <p>Another paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>
</body>
</html>`}
          />
        </div>
      </>
    ),
    
    "HTML Elements": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Elements</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML elements are the building blocks of web pages. Each element consists of:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Opening tag (<code className="bg-gray-100 px-1 rounded">{'<tagname>'}</code>)</li>
            <li>Content (text, other elements, or empty)</li>
            <li>Closing tag (<code className="bg-gray-100 px-1 rounded">{'</tagname>'}</code>)</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Element Anatomy:</h4>
          <div className="bg-gray-800 text-gray-200 p-4 rounded mt-2">
            <pre>{'<p class="intro">This is paragraph text</p>'}</pre>
            <div className="grid grid-cols-3 gap-2 mt-2 text-center">
              <div className="border border-green-500 p-1">Opening Tag</div>
              <div className="border border-yellow-500 p-1">Content</div>
              <div className="border border-red-500 p-1">Closing Tag</div>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Common Element Types:</h4>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Element</th>
                  <th className="border p-2">Description</th>
                  <th className="border p-2">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2"><code>{'<div>'}</code></td>
                  <td className="border p-2">Block-level container</td>
                  <td className="border p-2">{'<div>Section content</div>'}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<span>'}</code></td>
                  <td className="border p-2">Inline container</td>
                  <td className="border p-2">{'<span>inline text</span>'}</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<ul>'}</code>/<code>{'<ol>'}</code></td>
                  <td className="border p-2">Unordered/Ordered lists</td>
                  <td className="border p-2">
                    {'<ul><li>Item 1</li></ul>'}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<table>'}</code></td>
                  <td className="border p-2">Table structure</td>
                  <td className="border p-2">
                    {'<table><tr><td>Cell</td></tr></table>'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h4 className="font-semibold mt-6">Nested Elements Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <div class="container">
    <h1>Nesting Example</h1>
    <p>This paragraph contains <strong>bold text</strong>, 
    <em>italic text</em>, and a <a href="#">link</a>.</p>
    
    <ul>
      <li>List item <span class="highlight">1</span></li>
      <li>List item 2</li>
      <li>List item 3</li>
    </ul>
  </div>
</body>
</html>`}
          />
        </div>
      </>
    ),

    "HTML Attributes": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Attributes</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Attributes provide additional information about HTML elements. 
            They always appear in the opening tag and usually come in name/value pairs.
          </p>
          
          <h4 className="font-semibold mt-6">Common Attributes:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>id</code></h5>
              <p>Unique identifier for an element</p>
              <pre className="mt-2">{'<div id="header">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>class</code></h5>
              <p>Space-separated list of classes</p>
              <pre className="mt-2">{'<p class="intro important">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>style</code></h5>
              <p>Inline CSS styles</p>
              <pre className="mt-2">{'<h1 style="color: blue;">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>src</code></h5>
              <p>Source for embedded content</p>
              <pre className="mt-2">{'<img src="image.jpg">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>href</code></h5>
              <p>Hypertext reference for links</p>
              <pre className="mt-2">{'<a href="page.html">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>alt</code></h5>
              <p>Alternative text for images</p>
              <pre className="mt-2">{'<img alt="Description">'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Boolean Attributes:</h4>
          <p className="mt-2">
            Attributes like <code>disabled</code>, <code>readonly</code>, and <code>required</code> 
            don't require a value. Their presence alone indicates true.
          </p>
          <pre className="bg-gray-800 text-gray-200 p-4 rounded mt-2">
            {'<input type="text" disabled>\n<button type="submit" required>'}
          </pre>
          
          <h4 className="font-semibold mt-6">Data Attributes:</h4>
          <p className="mt-2">
            Custom attributes prefixed with <code>data-</code> can store extra information:
          </p>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <ul>
    <li data-id="235" data-category="electronics">Laptop</li>
    <li data-id="189" data-category="books">HTML Guide</li>
  </ul>
  
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const items = document.querySelectorAll('li');
      items.forEach(item => {
        item.addEventListener('click', () => {
          alert(\`ID: \${item.dataset.id}, Category: \${item.dataset.category}\`);
        });
      });
    });
  </script>
</body>
</html>`}
            height={400}
          />
        </div>
      </>
    ),

    "HTML Paragraphs": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Paragraphs</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            The <code>{'<p>'}</code> tag defines a paragraph in HTML. Paragraphs are block-level elements that:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Automatically add spacing before and after content</li>
            <li>Wrap text to fit the container width</li>
            <li>Should contain related text content</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Paragraph Structure:</h4>
          <pre className="bg-gray-800 text-gray-200 p-4 rounded mt-2">
            {'<p>Your paragraph text goes here</p>'}
          </pre>
          
          <h4 className="font-semibold mt-6">Line Breaks:</h4>
          <p className="mt-2">
            Use <code className="bg-gray-100 px-1 rounded">{'<br>'}</code> for manual line breaks within paragraphs:
          </p>
          <LiveHtmlEditor 
            initialCode={`<p>This is the first line.<br>This is the second line after a break.</p>`}
          />
          
          <h4 className="font-semibold mt-6">Preformatted Text:</h4>
          <p className="mt-2">
            Use <code className="bg-gray-100 px-1 rounded">{'<pre>'}</code> to preserve whitespace and formatting:
          </p>
          <LiveHtmlEditor 
            initialCode={`<pre>
function example() {
  console.log("Hello, World!");
  return 42;
}
</pre>`}
          />
        </div>
      </>
    ),

    "HTML Styles": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Styles</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            The <code>style</code> attribute allows inline CSS styling for HTML elements.
          </p>
          
          <h4 className="font-semibold mt-6">Inline CSS Syntax:</h4>
          <pre className="bg-gray-800 text-gray-200 p-4 rounded mt-2">
            {'<tagname style="property: value; property: value;">'}
          </pre>
          
          <h4 className="font-semibold mt-6">Common Style Properties:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Text</h5>
              <pre className="text-sm">{'color: red;\nfont-size: 16px;\ntext-align: center;'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Background</h5>
              <pre className="text-sm">{'background-color: #f0f0f0;\nbackground-image: url(...);'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Layout</h5>
              <pre className="text-sm">{'margin: 10px;\npadding: 15px;\nborder: 1px solid #000;'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Inline Styling Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1 style="color: blue; text-align: center;">Styled Heading</h1>
  
  <p style="font-family: Arial, sans-serif; font-size: 18px; 
  background-color: #f8f8f8; padding: 15px; border-left: 4px solid green;">
    This paragraph has custom inline styling.
  </p>
  
  <div style="display: flex; gap: 20px; margin-top: 20px;">
    <div style="background-color: lightblue; padding: 20px; border-radius: 8px; 
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
      Box 1
    </div>
    <div style="background-color: lightgreen; padding: 20px; border-radius: 8px; 
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
      Box 2
    </div>
  </div>
</body>
</html>`}
            height={400}
          />
          
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mt-4">
            <p><strong>Best Practice:</strong> Use inline styles sparingly. For maintainable code, 
            prefer CSS classes in external stylesheets.</p>
          </div>
        </div>
      </>
    ),

    "HTML Formatting": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Formatting</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML provides semantic tags to format text with specific meaning:
          </p>
          
          <h4 className="font-semibold mt-6">Formatting Tags:</h4>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Tag</th>
                  <th className="border p-2">Description</th>
                  <th className="border p-2">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2"><code>{'<strong>'}</code></td>
                  <td className="border p-2">Important text</td>
                  <td className="border p-2">{'<strong>Warning!</strong>'}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<em>'}</code></td>
                  <td className="border p-2">Emphasized text</td>
                  <td className="border p-2">{'<em>Required field</em>'}</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<mark>'}</code></td>
                  <td className="border p-2">Highlighted text</td>
                  <td className="border p-2">{'<mark>Key point</mark>'}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<small>'}</code></td>
                  <td className="border p-2">Smaller text</td>
                  <td className="border p-2">{'<small>Copyright notice</small>'}</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<del>'}</code></td>
                  <td className="border p-2">Deleted text</td>
                  <td className="border p-2">{'<del>$199</del>'}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<ins>'}</code></td>
                  <td className="border p-2">Inserted text</td>
                  <td className="border p-2">{'<ins>$149</ins>'}</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<sub>'}</code></td>
                  <td className="border p-2">Subscript</td>
                  <td className="border p-2">{'H<sub>2</sub>O'}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<sup>'}</code></td>
                  <td className="border p-2">Superscript</td>
                  <td className="border p-2">{'E = mc<sup>2</sup>'}</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h4 className="font-semibold mt-6">Formatting Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <p>
    <strong>Important:</strong> This text is <em>emphasized</em>.<br>
    Don't forget <mark>highlighted content</mark>.<br>
    Original price: <del>$199</del> New price: <ins>$149</ins><br>
    Chemical formula: H<sub>2</sub>O<br>
    Mathematical exponent: x<sup>2</sup> + y<sup>2</sup>
  </p>
  
  <p>
    <small>This is small text for disclaimers or copyright notices.</small>
  </p>
</body>
</html>`}
            height={300}
          />
        </div>
      </>
    ),

    "HTML Quotations": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Quotations</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML provides semantic tags for quoting content:
          </p>
          
          <h4 className="font-semibold mt-6">Quotation Elements:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<blockquote>'}</code></h5>
              <p>For longer quotations that stand as a separate block</p>
              <pre className="mt-2 text-sm">{'<blockquote cite="source-url">\n  Quote text\n</blockquote>'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<q>'}</code></h5>
              <p>For shorter inline quotations</p>
              <pre className="mt-2 text-sm">{'He said <q>This is a quote</q>'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<cite>'}</code></h5>
              <p>For citing creative work titles</p>
              <pre className="mt-2 text-sm">{'<cite>The Great Gatsby</cite> by F. Scott Fitzgerald'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<abbr>'}</code></h5>
              <p>For abbreviations and acronyms</p>
              <pre className="mt-2 text-sm">{'<abbr title="HyperText Markup Language">HTML</abbr>'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Quotation Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <blockquote cite="https://example.com/source">
    <p>I have not failed. I've just found 10,000 ways that won't work.</p>
    <footer>— Thomas Edison, <cite>American Inventor</cite></footer>
  </blockquote>
  
  <p>
    Albert Einstein said: 
    <q>Imagination is more important than knowledge.</q>
  </p>
  
  <p>
    The <abbr title="World Wide Web">WWW</abbr> was invented by Tim Berners-Lee.
  </p>
</body>
</html>`}
            height={350}
          />
        </div>
      </>
    ),

    "HTML Comments": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Comments</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Comments are written with <code>{'<!-- -->'}</code> syntax and are ignored by browsers.
          </p>
          
          <h4 className="font-semibold mt-6">Comment Syntax:</h4>
          <pre className="bg-gray-800 text-gray-200 p-4 rounded mt-2">
            {'<!-- This is a comment -->'}
          </pre>
          
          <h4 className="font-semibold mt-6">When to Use Comments:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li>Documenting code purpose and functionality</li>
            <li>Temporarily disabling code during testing</li>
            <li>Leaving notes for other developers</li>
            <li>Marking sections of complex code</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Commenting Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <!-- Main header section -->
  <header>
    <h1>Website Title</h1>
    
    <!-- Navigation will be added later -->
    <!--
    <nav>
      <a href="#">Home</a>
      <a href="#">About</a>
    </nav>
    -->
  </header>
  
  <!-- Main content area -->
  <main>
    <article>
      <h2>Article Title</h2>
      <p>This paragraph contains actual content.</p>
    </article>
  </main>
  
  <!-- Footer with contact info -->
  <footer>
    <p>Contact: email@example.com</p>
  </footer>
</body>
</html>`}
            height={400}
          />
          
          <div className="bg-green-50 border-l-4 border-green-400 p-4 mt-4">
            <p><strong>Best Practice:</strong> Use comments to explain "why" rather than "what". 
            Well-written code should be self-documenting.</p>
          </div>
        </div>
      </>
    ),

    "HTML Colors": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Colors</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Colors can be specified using:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Color names (red, blue, etc.)</li>
            <li>HEX values (#ff0000)</li>
            <li>RGB values (rgb(255, 0, 0))</li>
            <li>HSL values (hsl(0, 100%, 50%))</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Color Specification Methods:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Named Colors</h5>
              <p>140+ predefined names</p>
              <pre className="mt-2">{'<p style="color: tomato;">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">HEX Values</h5>
              <p>#RRGGBB format</p>
              <pre className="mt-2">{'<p style="color: #ff6347;">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">RGB Values</h5>
              <p>rgb(red, green, blue)</p>
              <pre className="mt-2">{'<p style="color: rgb(255, 99, 71);">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">HSL Values</h5>
              <p>hsl(hue, saturation, lightness)</p>
              <pre className="mt-2">{'<p style="color: hsl(9, 100%, 64%);">'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Color Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    .color-box {
      padding: 20px;
      margin: 10px;
      border-radius: 8px;
      color: white;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="color-box" style="background-color: tomato;">
    Tomato (#FF6347)
  </div>
  
  <div class="color-box" style="background-color: #1e90ff;">
    DodgerBlue (#1E90FF)
  </div>
  
  <div class="color-box" style="background-color: rgb(60, 179, 113);">
    MediumSeaGreen (rgb(60,179,113))
  </div>
  
  <div class="color-box" style="background-color: hsl(248, 53%, 58%);">
    SlateBlue (hsl(248,53%,58%))
  </div>
</body>
</html>`}
            height={350}
          />
        </div>
      </>
    ),

    "HTML CSS": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML CSS Integration</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            CSS can be integrated into HTML in three ways:
          </p>
          
          <h4 className="font-semibold mt-6">Integration Methods:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Inline CSS</h5>
              <p>Using style attribute</p>
              <pre className="mt-2 text-sm">{'<p style="color: blue;">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Internal CSS</h5>
              <p>Using {'<style>'} tag</p>
              <pre className="mt-2 text-sm">{'<style>\np { color: blue; }\n</style>'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">External CSS</h5>
              <p>Linking to .css file</p>
              <pre className="mt-2 text-sm">{'<link rel="stylesheet" href="styles.css">'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">CSS Integration Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <!-- External CSS -->
  <link rel="stylesheet" href="global.css">
  
  <!-- Internal CSS -->
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 20px;
      background-color: #f4f4f4;
    }
    
    .card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>CSS Integration</h1>
    
    <!-- Inline CSS -->
    <p style="font-style: italic; color: #e74c3c;">
      This paragraph uses inline styling.
    </p>
    
    <p>This paragraph uses styles from the internal CSS.</p>
  </div>
</body>
</html>`}
            height={450}
          />
        </div>
      </>
    ),

    // ... remaining topics ...
    "HTML Headings": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Headings</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Headings define the structure and hierarchy of your content. 
            HTML provides six levels of headings from <code className="bg-gray-100 px-1 rounded">{'<h1>'}</code> (most important) 
            to <code className="bg-gray-100 px-1 rounded">{'<h6>'}</code> (least important).
          </p>
          
          <h4 className="font-semibold mt-6">Heading Hierarchy:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1>Main Title (h1)</h1>
  <p>Introduction text...</p>
  
  <h2>Section Heading (h2)</h2>
  <p>Section content...</p>
  
  <h3>Subsection (h3)</h3>
  <p>Subsection details...</p>
  
  <h4>Sub-subsection (h4)</h4>
  <p>More specific content...</p>
</body>
</html>`}
          />
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
            <p><strong>Best Practice:</strong> Use only one <code>{'<h1>'}</code> per page for SEO. 
            Maintain a logical heading hierarchy without skipping levels.</p>
          </div>
        </div>
      </>
    ),

    "HTML Summary": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Summary</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML provides the foundation for all web content. Mastering HTML involves understanding:
          </p>
          
          <ul className="list-disc pl-6 space-y-2">
            <li>Document structure and semantic elements</li>
            <li>Proper use of attributes and values</li>
            <li>Accessibility best practices</li>
            <li>Form creation and validation</li>
            <li>Embedding multimedia content</li>
            <li>Responsive design principles</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Key Takeaways:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h5 className="font-bold">Semantics Matter</h5>
              <p>Use elements like <code>{'<header>'}</code>, <code>{'<nav>'}</code>, and <code>{'<article>'}</code> for better accessibility and SEO</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h5 className="font-bold">Progressive Enhancement</h5>
              <p>Build core functionality with HTML before adding CSS/JS</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h5 className="font-bold">Validation</h5>
              <p>Always validate your HTML using the W3C validator</p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <h5 className="font-bold">Accessibility</h5>
              <p>Use proper alt text, ARIA roles, and semantic structure</p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Final Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HTML Summary</title>
  <style>
    /* Responsive styles would go here */
  </style>
</head>
<body>
  <header>
    <h1>HTML Mastery</h1>
    <nav>
      <ul>
        <li><a href="#semantics">Semantics</a></li>
        <li><a href="#accessibility">Accessibility</a></li>
      </ul>
    </nav>
  </header>
  
  <main>
    <article id="semantics">
      <h2>Semantic HTML</h2>
      <p>Proper element usage improves SEO and accessibility...</p>
    </article>
    
    <article id="accessibility">
      <h2>Accessibility Features</h2>
      <p>Always include alt text, proper labels, and ARIA when needed...</p>
    </article>
  </main>
  
  <footer>
    <p>&copy; 2023 HTML Expert</p>
  </footer>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),
    "HTML Links": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Links</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Links are created using the <code>{'<a>'}</code> (anchor) element. 
            The <code>href</code> attribute specifies the destination URL.
          </p>
          
          <h4 className="font-semibold mt-6">Link Types:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Absolute URLs</h5>
              <pre className="mt-2 text-sm">{'<a href="https://example.com">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Relative URLs</h5>
              <pre className="mt-2 text-sm">{'<a href="about.html">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Anchor Links</h5>
              <pre className="mt-2 text-sm">{'<a href="#section">'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Link Attributes:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li><code>target</code> - Where to open the link (<code>_blank</code> for new tab)</li>
            <li><code>rel</code> - Relationship between documents (<code>nofollow</code>, <code>noopener</code>)</li>
            <li><code>download</code> - Prompts to save linked URL instead of navigating</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Link Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1>HTML Links</h1>
  
  <p>Absolute URL: 
    <a href="https://www.example.com" target="_blank" rel="noopener">Visit Example.com</a>
  </p>
  
  <p>Relative URL: 
    <a href="about.html">About Page</a>
  </p>
  
  <p>Email Link: 
    <a href="mailto:contact@example.com">Email Us</a>
  </p>
  
  <p>Telephone Link: 
    <a href="tel:+1234567890">Call Us</a>
  </p>
  
  <p>Download Link: 
    <a href="document.pdf" download>Download PDF</a>
  </p>
  
  <div id="section" style="margin-top: 500px;">
    <h2>Anchor Target</h2>
    <p>Jump to this section using #section</p>
  </div>
</body>
</html>`}
            height={400}
          />
        </div>
      </>
    ),

    "HTML Images": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Images</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Images are embedded using the <code>{'<img>'}</code> tag, which is a self-closing element.
          </p>
          
          <h4 className="font-semibold mt-6">Essential Attributes:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li><code>src</code> - Specifies the image path (required)</li>
            <li><code>alt</code> - Provides alternative text for accessibility (required)</li>
            <li><code>width</code>/<code>height</code> - Set display dimensions</li>
            <li><code>loading</code> - Controls lazy loading behavior (<code>lazy</code> or <code>eager</code>)</li>
            <li><code>srcset</code> - Provides multiple image sources for responsive design</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Image Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1>Image Examples</h1>
  
  <h2>Basic Image</h2>
  <img 
    src="https://via.placeholder.com/400x200" 
    alt="Placeholder Image"
    width="400"
    height="200"
  >
  
  <h2>Image with Caption</h2>
  <figure>
    <img 
      src="https://via.placeholder.com/600x300" 
      alt="Large placeholder"
      loading="lazy"
    >
    <figcaption>Figure 1: Example image with caption</figcaption>
  </figure>
  
  <h2>Responsive Images</h2>
  <img 
    srcset="
      small.jpg 480w,
      medium.jpg 800w,
      large.jpg 1200w
    "
    sizes="(max-width: 600px) 480px, 800px"
    src="medium.jpg" 
    alt="Responsive image example"
  >
  
  <h2>Image Map</h2>
  <img 
    src="https://via.placeholder.com/500x300" 
    alt="Image map example" 
    usemap="#examplemap"
  >
  
  <map name="examplemap">
    <area shape="rect" coords="0,0,250,150" href="#section1" alt="Section 1">
    <area shape="circle" coords="375,75,75" href="#section2" alt="Section 2">
  </map>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Favicon": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Favicon</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            A favicon (favorite icon) is a small image displayed in the browser tab. 
            Add it using the <code>{'<link>'}</code> element in the head section.
          </p>
          
          <h4 className="font-semibold mt-6">Implementation:</h4>
          <pre className="bg-gray-800 text-gray-200 p-4 rounded mt-2">
{`<head>
  <!-- Standard favicon -->
  <link rel="icon" href="favicon.ico" type="image/x-icon">
  
  <!-- Recommended multi-format favicon -->
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  
  <!-- Apple Touch Icon -->
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  
  <!-- Android Chrome -->
  <link rel="manifest" href="/site.webmanifest">
</head>`}
          </pre>
          
          <h4 className="font-semibold mt-6">Best Practices:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li>Use ICO format for maximum browser compatibility</li>
            <li>Provide multiple sizes (16x16, 32x32, 48x48, 64x64)</li>
            <li>Include PNG versions for modern browsers</li>
            <li>Add Apple Touch Icon for iOS devices</li>
            <li>Create a web manifest for Android devices</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Favicon Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <title>Favicon Example</title>
  <!-- Using emoji as favicon (temporary solution) -->
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🚀</text></svg>">
</head>
<body>
  <h1>Page with Rocket Favicon</h1>
  <p>Check the browser tab to see the favicon</p>
  <p>For production sites, use actual image files instead of emoji.</p>
</body>
</html>`}
            height={300}
          />
        </div>
      </>
    ),

    "HTML Page Title": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Page Title</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            The <code>{'<title>'}</code> element defines the document title shown in browser tabs and search results.
          </p>
          
          <h4 className="font-semibold mt-6">Best Practices:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li>Keep titles under 60 characters</li>
            <li>Include primary keywords at the beginning</li>
            <li>Make it descriptive and unique for each page</li>
            <li>Place in the <code>{'<head>'}</code> section</li>
            <li>Include brand name at the end (if applicable)</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Title Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <title>HTML Page Title - Web Development Tutorial | LearnHTML</title>
  <meta charset="UTF-8">
  <meta name="description" content="Learn about HTML page titles and best practices">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
  <h1>Understanding Page Titles</h1>
  <p>Check the browser tab to see this page's title. A good page title:</p>
  <ul>
    <li>Appears in search engine results</li>
    <li>Displays in browser tabs and bookmarks</li>
    <li>Helps users understand the page content</li>
    <li>Improves accessibility for screen reader users</li>
  </ul>
</body>
</html>`}
            height={350}
          />
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
            <p><strong>SEO Tip:</strong> The page title is one of the most important SEO factors. 
            Include your primary keyword and make it compelling for click-through rates.</p>
          </div>
        </div>
      </>
    ),

    "HTML Tables": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Tables</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Tables organize data into rows and columns. Use them for tabular data, not for page layout.
          </p>
          
          <h4 className="font-semibold mt-6">Table Structure:</h4>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Element</th>
                  <th className="border p-2">Description</th>
                  <th className="border p-2">Required</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2"><code>{'<table>'}</code></td>
                  <td className="border p-2">Table container</td>
                  <td className="border p-2">Yes</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<tr>'}</code></td>
                  <td className="border p-2">Table row</td>
                  <td className="border p-2">Yes</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<th>'}</code></td>
                  <td className="border p-2">Header cell</td>
                  <td className="border p-2">No</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<td>'}</code></td>
                  <td className="border p-2">Data cell</td>
                  <td className="border p-2">Yes</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<thead>'}</code></td>
                  <td className="border p-2">Table header section</td>
                  <td className="border p-2">No</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<tbody>'}</code></td>
                  <td className="border p-2">Table body section</td>
                  <td className="border p-2">No</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<tfoot>'}</code></td>
                  <td className="border p-2">Table footer section</td>
                  <td className="border p-2">No</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<caption>'}</code></td>
                  <td className="border p-2">Table title/description</td>
                  <td className="border p-2">No</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h4 className="font-semibold mt-6">Accessibility Features:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li>Use <code>scope</code> attribute on <code>{'<th>'}</code> to define row/column headers</li>
            <li>Add <code>caption</code> to describe table content</li>
            <li>Use <code>thead</code>, <code>tbody</code>, and <code>tfoot</code> for semantic structure</li>
            <li>Add <code>aria-describedby</code> for complex tables</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Table Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 20px 0;
      font-family: Arial, sans-serif;
    }
    caption {
      font-size: 1.2em;
      font-weight: bold;
      margin-bottom: 10px;
      caption-side: top;
      text-align: left;
    }
    th, td {
      border: 1px solid #ddd;
      padding: 12px;
      text-align: left;
    }
    th {
      background-color: #f2f2f2;
      font-weight: bold;
    }
    tfoot td {
      background-color: #e6f7ff;
      font-weight: bold;
    }
    tr:nth-child(even) {
      background-color: #f9f9f9;
    }
    tr:hover {
      background-color: #f1f1f1;
    }
  </style>
</head>
<body>
  <table>
    <caption>Employee Information</caption>
    <thead>
      <tr>
        <th scope="col">ID</th>
        <th scope="col">Name</th>
        <th scope="col">Position</th>
        <th scope="col">Department</th>
        <th scope="col">Salary</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>001</td>
        <td>John Doe</td>
        <td>Developer</td>
        <td>Engineering</td>
        <td>$85,000</td>
      </tr>
      <tr>
        <td>002</td>
        <td>Jane Smith</td>
        <td>Designer</td>
        <td>Creative</td>
        <td>$75,000</td>
      </tr>
      <tr>
        <td>003</td>
        <td>Mike Johnson</td>
        <td>Manager</td>
        <td>Operations</td>
        <td>$95,000</td>
      </tr>
      <tr>
        <td>004</td>
        <td>Sarah Williams</td>
        <td>Developer</td>
        <td>Engineering</td>
        <td>$90,000</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td colspan="4" scope="row">Total</td>
        <td>$345,000</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`}
            height={500}
          />
          
          <div className="bg-green-50 border-l-4 border-green-400 p-4 mt-4">
            <p><strong>Best Practice:</strong> Only use tables for tabular data. For page layout, 
            use CSS Grid or Flexbox instead.</p>
          </div>
        </div>
      </>
    ),

    "HTML Lists": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Lists</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML provides three types of lists for organizing content:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Unordered Lists</h5>
              <p>Bulleted lists using <code>{'<ul>'}</code></p>
              <pre className="mt-2 text-sm">{'<ul>\n  <li>Item</li>\n</ul>'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Ordered Lists</h5>
              <p>Numbered lists using <code>{'<ol>'}</code></p>
              <pre className="mt-2 text-sm">{'<ol>\n  <li>First</li>\n</ol>'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Description Lists</h5>
              <p>Term-definition pairs using <code>{'<dl>'}</code></p>
              <pre className="mt-2 text-sm">{'<dl>\n  <dt>Term</dt>\n  <dd>Definition</dd>\n</dl>'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">List Attributes:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li><code>type</code> - Bullet/number style (disc, circle, square, 1, A, a, I, i)</li>
            <li><code>start</code> - Starting number for ordered lists</li>
            <li><code>reversed</code> - Reverse numbering for ordered lists</li>
          </ul>
          
          <h4 className="font-semibold mt-6">List Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h2>Unordered List</h2>
  <ul>
    <li>Coffee</li>
    <li>Tea
      <ul>
        <li>Black tea</li>
        <li>Green tea</li>
      </ul>
    </li>
    <li>Milk</li>
  </ul>

  <h2>Ordered List</h2>
  <ol type="A" start="3">
    <li>Third item</li>
    <li>Fourth item</li>
    <li>Fifth item</li>
  </ol>
  
  <h2>Description List</h2>
  <dl>
    <dt>HTML</dt>
    <dd>HyperText Markup Language</dd>
    
    <dt>CSS</dt>
    <dd>Cascading Style Sheets</dd>
    
    <dt>JavaScript</dt>
    <dd>Programming language for the Web</dd>
  </dl>
</body>
</html>`}
            height={450}
          />
        </div>
      </>
    ),

    "HTML Block & Inline": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">Block & Inline Elements</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML elements are categorized as either block-level or inline elements:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Block Elements</h5>
              <ul className="list-disc pl-6 mt-2">
                <li>Start on a new line</li>
                <li>Take full available width</li>
                <li>Can contain other elements</li>
                <li>Examples: <code>{'<div>'}</code>, <code>{'<h1>'}</code>, <code>{'<p>'}</code></li>
              </ul>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Inline Elements</h5>
              <ul className="list-disc pl-6 mt-2">
                <li>Do not start new lines</li>
                <li>Take only necessary width</li>
                <li>Cannot contain block elements</li>
                <li>Examples: <code>{'<span>'}</code>, <code>{'<a>'}</code>, <code>{'<strong>'}</code></li>
              </ul>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Element Flow Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    .block { 
      background-color: lightblue;
      border: 1px solid blue;
      padding: 10px;
      margin-bottom: 10px;
    }
    .inline {
      background-color: lightcoral;
      border: 1px solid red;
      padding: 4px;
    }
  </style>
</head>
<body>
  <div class="block">Block Element 1</div>
  <div class="block">Block Element 2 
    <span class="inline">Inline inside block</span>
  </div>
  
  <p>This paragraph contains <span class="inline">inline elements</span> 
  and <strong class="inline">another inline</strong>.</p>
  
  <div class="block">
    <p>Block containing multiple inlines: 
      <a href="#" class="inline">Link</a>, 
      <strong class="inline">Strong</strong>, 
      <em class="inline">Emphasis</em>
    </p>
  </div>
  
  <!-- This would be invalid: -->
  <!-- <span class="inline"><div>Block inside inline</div></span> -->
</body>
</html>`}
            height={350}
          />
        </div>
      </>
    ),

    "HTML Div": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Div Element</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            The <code>{'<div>'}</code> element is a generic container for flow content:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Block-level element with no semantic meaning</li>
            <li>Used for grouping and styling content</li>
            <li>Commonly used with CSS for layout purposes</li>
            <li>Can contain any type of content</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Div Usage Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    .container {
      display: flex;
      gap: 20px;
      padding: 20px;
      background-color: #f0f0f0;
    }
    .card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 15px;
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      flex: 1;
    }
    .header {
      font-size: 24px;
      margin-bottom: 20px;
      color: #333;
      text-align: center;
      padding: 10px;
      background-color: #e6f7ff;
    }
    .footer {
      text-align: center;
      padding: 10px;
      background-color: #333;
      color: white;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <div class="header">Product Showcase</div>
  
  <div class="container">
    <div class="card">
      <h3>Product 1</h3>
      <p>Description of product one</p>
      <button>Buy Now</button>
    </div>
    
    <div class="card">
      <h3>Product 2</h3>
      <p>Description of product two</p>
      <button>Buy Now</button>
    </div>
    
    <div class="card">
      <h3>Product 3</h3>
      <p>Description of product three</p>
      <button>Buy Now</button>
    </div>
  </div>
  
  <div class="footer">
    <p>&copy; 2023 Company Name</p>
  </div>
</body>
</html>`}
            height={400}
          />
        </div>
      </>
    ),

    "HTML Classes": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Classes</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            The <code>class</code> attribute:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Assigns one or more classnames to an element</li>
            <li>Used for CSS styling and JavaScript selection</li>
            <li>Multiple classes separated by spaces</li>
            <li>Reusable across multiple elements</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Class Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    .highlight { background-color: yellow; }
    .important { font-weight: bold; border: 2px solid red; padding: 5px; }
    .center { text-align: center; }
    .rounded { border-radius: 8px; }
    .shadow { box-shadow: 0 2px 5px rgba(0,0,0,0.2); }
    .large { font-size: 24px; }
    .error { color: #d32f2f; }
  </style>
</head>
<body>
  <div class="center">
    <h1>Class Attribute Examples</h1>
  </div>
  
  <p class="highlight">This paragraph has a highlight class</p>
  
  <p class="important rounded">Important text with rounded corners</p>
  
  <div class="shadow rounded" style="padding: 20px; margin: 20px;">
    <p>Container with shadow and rounded corners</p>
  </div>
  
  <button class="important rounded large">Important Button</button>
  
  <p class="error">This is an error message</p>
  
  <p class="highlight error">Highlighted error message</p>
</body>
</html>`}
            height={450}
          />
        </div>
      </>
    ),

    "HTML Id": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML ID Attribute</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            The <code>id</code> attribute provides a unique identifier for an HTML element:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Must be unique within the document</li>
            <li>Used for anchor links and JavaScript DOM manipulation</li>
            <li>Higher specificity than classes in CSS</li>
            <li>Only one id per element</li>
          </ul>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
            <p><strong>Important:</strong> IDs must be unique within a page. 
            Use classes for styling multiple elements.</p>
          </div>
          
          <h4 className="font-semibold mt-6">ID Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    #header { 
      background-color: #333;
      color: white;
      padding: 20px;
      text-align: center;
    }
    #main-content {
      padding: 20px;
      border: 1px solid #ddd;
      margin: 20px;
    }
    #special-button {
      background-color: #4CAF50;
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      display: block;
      margin: 10px auto;
    }
    #footer {
      background-color: #f1f1f1;
      text-align: center;
      padding: 10px;
    }
    #message {
      background-color: #e6f7ff;
      padding: 10px;
      border-left: 4px solid #1890ff;
      margin: 10px 0;
    }
  </style>
</head>
<body>
  <div id="header">
    <h1>Page Header</h1>
  </div>
  
  <div id="main-content">
    <p>This is the main content area</p>
    <button id="special-button">Unique Button</button>
    <p><a href="#footer">Jump to Footer</a></p>
    
    <div id="message">
      This is a special message section
    </div>
  </div>
  
  <div id="footer">
    <p>© 2023 Website Footer</p>
  </div>
  
  <script>
    document.getElementById('special-button').addEventListener('click', function() {
      document.getElementById('message').textContent = 
        "Button clicked at " + new Date().toLocaleTimeString();
    });
  </script>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Iframes": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Iframes</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Iframes embed external content within a page:
          </p>
          <pre className="bg-gray-800 text-gray-200 p-4 rounded mt-2">
            {'<iframe src="URL" title="description"></iframe>'}
          </pre>
          
          <h4 className="font-semibold mt-6">Essential Attributes:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li><code>src</code> - Source URL</li>
            <li><code>title</code> - Accessibility description (required)</li>
            <li><code>width</code>/<code>height</code> - Dimensions</li>
            <li><code>sandbox</code> - Security restrictions</li>
            <li><code>allowfullscreen</code> - Allows fullscreen mode</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Iframe Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    .iframe-container {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      margin: 20px 0;
    }
    .iframe-box {
      border: 1px solid #ddd;
      padding: 10px;
      border-radius: 8px;
      flex: 1;
      min-width: 300px;
    }
  </style>
</head>
<body>
  <h1>Iframe Examples</h1>
  
  <div class="iframe-container">
    <div class="iframe-box">
      <h3>Google Map</h3>
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304603!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s" 
        width="100%" 
        height="300" 
        style="border:0;" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade"
        title="New York Map"
      ></iframe>
    </div>
    
    <div class="iframe-box">
      <h3>YouTube Video</h3>
      <iframe 
        width="100%" 
        height="300" 
        src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
        title="YouTube video player" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen
      ></iframe>
    </div>
  </div>
  
  <h3>Local Content</h3>
  <iframe 
    srcdoc="<h2>Embedded HTML</h2><p>This is HTML content embedded with iframe</p><button onclick='alert(\"Hello from iframe!\")'>Click Me</button>" 
    width="100%" 
    height="200"
    title="Local HTML Content"
    sandbox="allow-scripts"
  ></iframe>
</body>
</html>`}
            height={600}
          />
          
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mt-4">
            <p><strong>Security Note:</strong> Use the <code>sandbox</code> attribute to restrict iframe capabilities. 
            Be cautious when embedding content from untrusted sources.</p>
          </div>
        </div>
      </>
    ),

    "HTML JavaScript": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML JavaScript</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            JavaScript adds interactivity to HTML pages through several integration methods:
          </p>
          
          <h4 className="font-semibold mt-6">Integration Methods:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Inline Script</h5>
              <pre className="mt-2 text-sm">{'<button onclick="alert(\'Hello\')">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Internal Script</h5>
              <pre className="mt-2 text-sm">{'<script>\n// JavaScript code\n</script>'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">External Script</h5>
              <pre className="mt-2 text-sm">{'<script src="script.js"></script>'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">JavaScript Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1>JavaScript Integration</h1>
  
  <div>
    <button onclick="alert('Inline event handler')">
      Inline Event
    </button>
    
    <button id="internalButton">
      Internal Script
    </button>
    
    <button id="externalButton">
      External Script
    </button>
  </div>
  
  <div id="output" style="margin: 20px; padding: 15px; background: #f0f0f0;">
    JavaScript output will appear here
  </div>
  
  <script>
    // Internal script
    document.getElementById('internalButton').addEventListener('click', function() {
      const now = new Date();
      document.getElementById('output').innerHTML = 
        \`<strong>Internal script executed</strong> at \${now.toLocaleTimeString()}\`;
    });
  </script>
  
  <!-- External script would typically be in separate file -->
  <script>
    // Simulating external script
    document.getElementById('externalButton').addEventListener('click', function() {
      const output = document.getElementById('output');
      output.innerHTML = '<strong>External script executed</strong>';
      output.style.backgroundColor = '#e6f7ff';
      
      setTimeout(() => {
        output.innerHTML = 'Output cleared after 2 seconds';
        output.style.backgroundColor = '#f0f0f0';
      }, 2000);
    });
  </script>
</body>
</html>`}
            height={450}
          />
        </div>
      </>
    ),

    "HTML File Paths": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML File Paths</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            File paths specify locations of external resources like images, scripts, and stylesheets:
          </p>
          
          <h4 className="font-semibold mt-6">Path Types:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Absolute Paths</h5>
              <pre className="mt-2 text-sm">https://example.com/images/pic.jpg</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Relative Paths</h5>
              <pre className="mt-2 text-sm">images/pic.jpg</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Root Paths</h5>
              <pre className="mt-2 text-sm">/images/pic.jpg</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Directory Navigation:</h4>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Path</th>
                  <th className="border p-2">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2"><code>file.html</code></td>
                  <td className="border p-2">Same directory</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>images/photo.jpg</code></td>
                  <td className="border p-2">Inside images directory</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>../about.html</code></td>
                  <td className="border p-2">Parent directory</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>../../styles.css</code></td>
                  <td className="border p-2">Two levels up</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>/assets/logo.png</code></td>
                  <td className="border p-2">Root directory</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h4 className="font-semibold mt-6">Path Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <title>File Path Examples</title>
  <!-- Root-relative path -->
  <link rel="stylesheet" href="/styles/main.css">
  
  <!-- Relative path -->
  <link rel="icon" href="images/favicon.ico">
</head>
<body>
  <h1>File Path Demonstration</h1>
  
  <!-- Relative paths -->
  <img src="images/logo.png" alt="Company Logo">
  <img src="../shared/banner.jpg" alt="Banner Image">
  
  <p>Link to <a href="docs/manual.pdf">documentation (PDF)</a></p>
  
  <!-- Absolute path -->
  <p>Visit our <a href="https://example.com/about">About page</a></p>
  
  <!-- Parent directory path -->
  <p>Back to <a href="../index.html">home page</a></p>
  
  <div>
    <h2>Resource Loading</h2>
    <!-- Subdirectory path -->
    <img src="assets/icons/icon1.svg" alt="Icon 1" width="50">
    <img src="assets/icons/icon2.svg" alt="Icon 2" width="50">
  </div>
  
  <!-- Script with relative path -->
  <script src="scripts/app.js"></script>
</body>
</html>`}
            height={450}
          />
        </div>
      </>
    ),

    "HTML Head": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Head Element</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            The <code>{'<head>'}</code> element contains metadata, scripts, and stylesheets:
          </p>
          
          <h4 className="font-semibold mt-6">Common Head Elements:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<title>'}</code></h5>
              <p>Page title shown in browser tab</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<meta>'}</code></h5>
              <p>Metadata like charset, viewport, description</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<link>'}</code></h5>
              <p>External resources like CSS files and favicons</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<style>'}</code></h5>
              <p>Internal CSS styles</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<script>'}</code></h5>
              <p>JavaScript code or links to external scripts</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<base>'}</code></h5>
              <p>Base URL for relative URLs</p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Head Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <!-- Character encoding -->
  <meta charset="UTF-8">
  
  <!-- Viewport for responsive design -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  
  <!-- Page description for SEO -->
  <meta name="description" content="Learn about HTML head element">
  
  <!-- Keywords for SEO (less important now) -->
  <meta name="keywords" content="HTML, head, metadata">
  
  <!-- Author information -->
  <meta name="author" content="John Doe">
  
  <!-- Page refresh/redirect -->
  <!-- <meta http-equiv="refresh" content="30"> -->
  
  <!-- External CSS -->
  <link rel="stylesheet" href="styles/main.css">
  
  <!-- Favicon -->
  <link rel="icon" href="favicon.ico" type="image/x-icon">
  
  <!-- Internal CSS -->
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
    }
  </style>
  
  <!-- External JavaScript -->
  <script src="scripts/analytics.js" defer></script>
  
  <!-- Page title -->
  <title>HTML Head Element - Comprehensive Guide</title>
</head>
<body>
  <h1>Understanding the Head Element</h1>
  <p>The head section contains important metadata and resources.</p>
  
  <!-- Internal JavaScript -->
  <script>
    console.log('Page loaded successfully');
    document.addEventListener('DOMContentLoaded', function() {
      document.querySelector('h1').style.color = '#1890ff';
    });
  </script>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),


    "HTML Layout": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Layout</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML layout structures content using semantic elements introduced in HTML5:
          </p>
          
          <h4 className="font-semibold mt-6">Semantic Layout Elements:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<header>'}</code></h5>
              <p>Introductory content or navigation</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<nav>'}</code></h5>
              <p>Navigation links</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<main>'}</code></h5>
              <p>Primary content of the document</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<article>'}</code></h5>
              <p>Self-contained composition</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<section>'}</code></h5>
              <p>Thematic grouping of content</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<aside>'}</code></h5>
              <p>Content indirectly related to main content</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<footer>'}</code></h5>
              <p>Footer for its nearest sectioning element</p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Layout Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; line-height: 1.6; }
    
    header, footer, nav, main, article, section, aside {
      padding: 20px;
      margin: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
    }
    
    header { background-color: #333; color: white; }
    nav { background-color: #f1f1f1; }
    main { background-color: #fff; }
    article { background-color: #e6f7ff; }
    section { background-color: #f9f9f9; }
    aside { background-color: #f0f0f0; }
    footer { background-color: #333; color: white; text-align: center; }
    
    .container {
      display: flex;
      flex-wrap: wrap;
    }
    
    main {
      flex: 3;
      min-width: 300px;
    }
    
    aside {
      flex: 1;
      min-width: 200px;
    }
  </style>
</head>
<body>
  <header>
    <h1>Website Header</h1>
    <p>Tagline or introductory text</p>
  </header>
  
  <nav>
    <a href="#">Home</a> | 
    <a href="#">About</a> | 
    <a href="#">Services</a> | 
    <a href="#">Contact</a>
  </nav>
  
  <div class="container">
    <main>
      <article>
        <h2>Article Title</h2>
        <p>Main article content...</p>
      </article>
      
      <section>
        <h3>Related Section</h3>
        <p>Additional content related to the article</p>
      </section>
    </main>
    
    <aside>
      <h3>Sidebar</h3>
      <p>Additional information or widgets</p>
    </aside>
  </div>
  
  <footer>
    <p>&copy; 2023 Company Name. All rights reserved.</p>
  </footer>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Responsive": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">Responsive HTML</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Responsive design ensures web pages look good on all devices using:
          </p>
          
          <h4 className="font-semibold mt-6">Key Techniques:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Viewport Meta Tag</h5>
              <pre className="mt-2 text-sm">{'<meta name="viewport" content="width=device-width, initial-scale=1.0">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Fluid Layouts</h5>
              <p>Use percentages instead of fixed widths</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Media Queries</h5>
              <p>Apply CSS based on device characteristics</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Flexible Images</h5>
              <pre className="mt-2 text-sm">{'img { max-width: 100%; height: auto; }'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Responsive Units</h5>
              <p>Use rem, em, vw, vh instead of px</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Mobile-First</h5>
              <p>Design for mobile then enhance for larger screens</p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Responsive Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial; margin: 0; }
    
    .header {
      background-color: #333;
      color: white;
      padding: 15px;
      text-align: center;
    }
    
    .row {
      display: flex;
      flex-wrap: wrap;
    }
    
    .column {
      flex: 25%;
      padding: 15px;
    }
    
    /* For tablets: 2 columns */
    @media screen and (max-width: 992px) {
      .column { flex: 50%; }
    }
    
    /* For mobile: 1 column */
    @media screen and (max-width: 600px) {
      .row { flex-direction: column; }
    }
    
    .card {
      background-color: #f1f1f1;
      padding: 20px;
      margin: 10px 0;
      border-radius: 5px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Responsive Layout</h1>
    <p>Resize the browser window to see the effect</p>
  </div>
  
  <div class="row">
    <div class="column">
      <div class="card">
        <h2>Column 1</h2>
        <p>Content for column one</p>
      </div>
    </div>
    
    <div class="column">
      <div class="card">
        <h2>Column 2</h2>
        <p>Content for column two</p>
      </div>
    </div>
    
    <div class="column">
      <div class="card">
        <h2>Column 3</h2>
        <p>Content for column three</p>
      </div>
    </div>
    
    <div class="column">
      <div class="card">
        <h2>Column 4</h2>
        <p>Content for column four</p>
      </div>
    </div>
  </div>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Computercode": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Computercode</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML provides elements for displaying computer code:
          </p>
          
          <h4 className="font-semibold mt-6">Code Elements:</h4>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Element</th>
                  <th className="border p-2">Description</th>
                  <th className="border p-2">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2"><code>{'<code>'}</code></td>
                  <td className="border p-2">Inline code snippet</td>
                  <td className="border p-2">{'<code>console.log()</code>'}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<pre>'}</code></td>
                  <td className="border p-2">Preformatted text block</td>
                  <td className="border p-2">{'<pre>multiline\ncode</pre>'}</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<kbd>'}</code></td>
                  <td className="border p-2">Keyboard input</td>
                  <td className="border p-2">{'Press <kbd>Ctrl</kbd> + <kbd>C</kbd>'}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2"><code>{'<samp>'}</code></td>
                  <td className="border p-2">Sample output</td>
                  <td className="border p-2">{'<samp>File not found</samp>'}</td>
                </tr>
                <tr>
                  <td className="border p-2"><code>{'<var>'}</code></td>
                  <td className="border p-2">Variable name</td>
                  <td className="border p-2">{'<var>let x = 5;</var>'}</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h4 className="font-semibold mt-6">Computercode Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1>Computer Code Elements</h1>
  
  <p>To copy text, press <kbd>Ctrl</kbd> + <kbd>C</kbd>.</p>
  
  <p>To save a file in JavaScript: <code>fs.writeFileSync('file.txt', content);</code></p>
  
  <p>Sample output from a program: <samp>Error: File not found</samp></p>
  
  <p>Define a variable: <var>let counter</var> = 0;</p>
  
  <h2>Code Block Example:</h2>
  <pre><code>function helloWorld() {
  // This is a comment
  console.log("Hello, World!");
  return true;
}</code></pre>
  
  <h2>HTML Code Example:</h2>
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;title&gt;Page Title&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello World!&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Semantics": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Semantics</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Semantic HTML uses meaningful elements to convey content structure:
          </p>
          
          <h4 className="font-semibold mt-6">Benefits of Semantic HTML:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Accessibility:</strong> Screen readers understand content structure</li>
            <li><strong>SEO:</strong> Search engines better understand content</li>
            <li><strong>Maintainability:</strong> Easier to understand code structure</li>
            <li><strong>Future Compatibility:</strong> Standards evolve with clear meaning</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Semantic Elements:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<article>'}</code></h5>
              <p>Self-contained composition</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<aside>'}</code></h5>
              <p>Content indirectly related to main content</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<details>'}</code></h5>
              <p>Disclosure widget with hidden content</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<figure>'}</code></h5>
              <p>Self-contained content with caption</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<footer>'}</code></h5>
              <p>Footer for its nearest section</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<header>'}</code></h5>
              <p>Introductory content</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<main>'}</code></h5>
              <p>Dominant content of the document</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<nav>'}</code></h5>
              <p>Navigation links</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<section>'}</code></h5>
              <p>Thematic grouping of content</p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Semantic Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <header>
    <h1>Website Title</h1>
    <nav>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  </header>
  
  <main>
    <article>
      <header>
        <h2>Article Title</h2>
        <p>Published on <time datetime="2023-06-15">June 15, 2023</time></p>
      </header>
      
      <section>
        <h3>Introduction</h3>
        <p>Article introduction content...</p>
      </section>
      
      <section>
        <h3>Main Content</h3>
        <p>Detailed article content...</p>
        <figure>
          <img src="https://via.placeholder.com/400x200" alt="Example image">
          <figcaption>Figure 1: Example image</figcaption>
        </figure>
      </section>
      
      <footer>
        <p>Article footer with author information</p>
      </footer>
    </article>
    
    <aside>
      <h3>Related Content</h3>
      <p>Additional resources or links</p>
    </aside>
  </main>
  
  <footer>
    <p>&copy; 2023 Company Name. All rights reserved.</p>
    <details>
      <summary>Contact Information</summary>
      <p>Email: contact@example.com</p>
      <p>Phone: (123) 456-7890</p>
    </details>
  </footer>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Style Guide": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Style Guide</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Consistent HTML style improves readability and maintainability:
          </p>
          
          <h4 className="font-semibold mt-6">Key Guidelines:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Document Structure</h5>
              <ul className="list-disc pl-6 mt-2">
                <li>Use HTML5 doctype: <code>{'<!DOCTYPE html>'}</code></li>
                <li>Declare language: <code>{'<html lang="en">'}</code></li>
                <li>Use UTF-8 charset</li>
              </ul>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Code Formatting</h5>
              <ul className="list-disc pl-6 mt-2">
                <li>Use lowercase for tags and attributes</li>
                <li>Quote attribute values</li>
                <li>Indent nested elements (2 spaces)</li>
              </ul>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Semantic Elements</h5>
              <ul className="list-disc pl-6 mt-2">
                <li>Prefer semantic elements over divs</li>
                <li>Use heading hierarchy properly</li>
                <li>Include alt text for images</li>
              </ul>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Accessibility</h5>
              <ul className="list-disc pl-6 mt-2">
                <li>Use ARIA attributes when needed</li>
                <li>Ensure proper contrast ratios</li>
                <li>Make interactive elements keyboard accessible</li>
              </ul>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Well-Formatted HTML:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HTML Style Guide Example</title>
  <link rel="stylesheet" href="styles/main.css">
  
  <style>
    /* Internal CSS */
    body {
      font-family: 'Arial', sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
  </style>
</head>
<body>
  <header role="banner">
    <h1>Website Title</h1>
    <nav aria-label="Main navigation">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  </header>
  
  <main>
    <article>
      <h2>Article Title</h2>
      <p>
        This is a paragraph with properly formatted HTML. All tags are 
        lowercase, attributes are quoted, and the code is consistently indented.
      </p>
      
      <section>
        <h3>Subsection</h3>
        <p>
          Additional content with a <a href="#" target="_blank" rel="noopener">properly formatted link</a>.
        </p>
        
        <img 
          src="https://via.placeholder.com/600x400" 
          alt="Placeholder image with proper alt text"
          width="600"
          height="400"
          loading="lazy"
        >
      </section>
    </article>
  </main>
  
  <footer role="contentinfo">
    <p>&copy; 2023 Company Name. All rights reserved.</p>
  </footer>
  
  <script src="scripts/main.js" defer></script>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Entities": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Entities</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Entities display reserved characters and special symbols:
          </p>
          
          <h4 className="font-semibold mt-6">Common Entities:</h4>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Character</th>
                  <th className="border p-2">Entity Name</th>
                  <th className="border p-2">Entity Number</th>
                  <th className="border p-2">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">&lt;</td>
                  <td className="border p-2"><code>&amp;lt;</code></td>
                  <td className="border p-2"><code>&amp;#60;</code></td>
                  <td className="border p-2">Less than</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">&gt;</td>
                  <td className="border p-2"><code>&amp;gt;</code></td>
                  <td className="border p-2"><code>&amp;#62;</code></td>
                  <td className="border p-2">Greater than</td>
                </tr>
                <tr>
                  <td className="border p-2">&amp;</td>
                  <td className="border p-2"><code>&amp;amp;</code></td>
                  <td className="border p-2"><code>&amp;#38;</code></td>
                  <td className="border p-2">Ampersand</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">&quot;</td>
                  <td className="border p-2"><code>&amp;quot;</code></td>
                  <td className="border p-2"><code>&amp;#34;</code></td>
                  <td className="border p-2">Double quotation mark</td>
                </tr>
                <tr>
                  <td className="border p-2">&apos;</td>
                  <td className="border p-2"><code>&amp;apos;</code></td>
                  <td className="border p-2"><code>&amp;#39;</code></td>
                  <td className="border p-2">Single quotation mark</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">&nbsp;</td>
                  <td className="border p-2"><code>&amp;nbsp;</code></td>
                  <td className="border p-2"><code>&amp;#160;</code></td>
                  <td className="border p-2">Non-breaking space</td>
                </tr>
                <tr>
                  <td className="border p-2">&copy;</td>
                  <td className="border p-2"><code>&amp;copy;</code></td>
                  <td className="border p-2"><code>&amp;#169;</code></td>
                  <td className="border p-2">Copyright symbol</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h4 className="font-semibold mt-6">Entity Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1>HTML Entities Examples</h1>
  
  <h2>Reserved Characters</h2>
  <p>
    Less than: &lt; <br>
    Greater than: &gt; <br>
    Ampersand: &amp; <br>
    Double quote: &quot; <br>
    Single quote: &apos;
  </p>
  
  <h2>Special Symbols</h2>
  <p>
    Copyright: &copy; <br>
    Registered: &reg; <br>
    Trademark: &trade; <br>
    Euro: &euro; <br>
    Cent: &cent;
  </p>
  
  <h2>Mathematical Symbols</h2>
  <p>
    Sum: &sum; <br>
    Integral: &int; <br>
    Pi: &pi; <br>
    Infinity: &infin;
  </p>
  
  <h2>Non-breaking Space</h2>
  <p>This&nbsp;text&nbsp;has&nbsp;non-breaking&nbsp;spaces.</p>
  
  <h2>HTML Code Display</h2>
  <p>
    To create a paragraph, use: &lt;p&gt;Content&lt;/p&gt;
  </p>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Symbols": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Symbols</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            HTML symbols display special characters not on keyboards:
          </p>
          
          <h4 className="font-semibold mt-6">Symbol Categories:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Mathematical</h5>
              <p>∑ ∫ π ∞</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Currency</h5>
              <p>€ £ ¥ ¢</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Arrows</h5>
              <p>← → ↑ ↓</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Technical</h5>
              <p>⌘ ⌥ ⎋ ⌫</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Shapes</h5>
              <p>■ ● ▲ ▼</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Miscellaneous</h5>
              <p>☎ ✉ ♥ ★</p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Symbol Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    .symbol-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 10px;
      margin: 20px 0;
      text-align: center;
    }
    .symbol {
      font-size: 24px;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
    }
    .symbol-code {
      font-size: 12px;
      color: #666;
    }
  </style>
</head>
<body>
  <h1>HTML Symbols</h1>
  
  <h2>Mathematical Symbols</h2>
  <div class="symbol-grid">
    <div class="symbol">∑ <div class="symbol-code">&amp;sum;</div></div>
    <div class="symbol">∫ <div class="symbol-code">&amp;int;</div></div>
    <div class="symbol">π <div class="symbol-code">&amp;pi;</div></div>
    <div class="symbol">∞ <div class="symbol-code">&amp;infin;</div></div>
    <div class="symbol">± <div class="symbol-code">&amp;plusmn;</div></div>
    <div class="symbol">≠ <div class="symbol-code">&amp;ne;</div></div>
  </div>
  
  <h2>Currency Symbols</h2>
  <div class="symbol-grid">
    <div class="symbol">€ <div class="symbol-code">&amp;euro;</div></div>
    <div class="symbol">£ <div class="symbol-code">&amp;pound;</div></div>
    <div class="symbol">¥ <div class="symbol-code">&amp;yen;</div></div>
    <div class="symbol">¢ <div class="symbol-code">&amp;cent;</div></div>
    <div class="symbol">₹ <div class="symbol-code">&amp;#8377;</div></div>
    <div class="symbol">₽ <div class="symbol-code">&amp;#8381;</div></div>
  </div>
  
  <h2>Arrow Symbols</h2>
  <div class="symbol-grid">
    <div class="symbol">← <div class="symbol-code">&amp;larr;</div></div>
    <div class="symbol">→ <div class="symbol-code">&amp;rarr;</div></div>
    <div class="symbol">↑ <div class="symbol-code">&amp;uarr;</div></div>
    <div class="symbol">↓ <div class="symbol-code">&amp;darr;</div></div>
    <div class="symbol">↔ <div class="symbol-code">&amp;harr;</div></div>
    <div class="symbol">⇨ <div class="symbol-code">&amp;#8680;</div></div>
  </div>
  
  <h2>Other Useful Symbols</h2>
  <div class="symbol-grid">
    <div class="symbol">© <div class="symbol-code">&amp;copy;</div></div>
    <div class="symbol">® <div class="symbol-code">&amp;reg;</div></div>
    <div class="symbol">™ <div class="symbol-code">&amp;trade;</div></div>
    <div class="symbol">♥ <div class="symbol-code">&amp;hearts;</div></div>
    <div class="symbol">★ <div class="symbol-code">&amp;starf;</div></div>
    <div class="symbol">☎ <div class="symbol-code">&amp;phone;</div></div>
  </div>
</body>
</html>`}
            height={600}
          />
        </div>
      </>
    ),

    "HTML Emojis": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Emojis</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Emojis can be added using Unicode characters or decimal references:
          </p>
          
          <h4 className="font-semibold mt-6">Emoji Implementation:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Direct Unicode</h5>
              <pre className="mt-2">😀 🚀 🎉</pre>
              <p className="mt-2">Copy-paste emojis directly into HTML</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Decimal Reference</h5>
              <pre className="mt-2">{'&#128512; &#128640; &#127881;'}</pre>
              <p className="mt-2">Use <code>&amp;#</code> + decimal code</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Hexadecimal Reference</h5>
              <pre className="mt-2">{'&#x1F600; &#x1F680; &#x1F389;'}</pre>
              <p className="mt-2">Use <code>&amp;#x</code> + hex code</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">CSS Content</h5>
              <pre className="mt-2">{'content: "\\1F600";'}</pre>
              <p className="mt-2">Use in CSS with escaped hex code</p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Emoji Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    .emoji-grid {
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      gap: 10px;
      margin: 20px 0;
      text-align: center;
    }
    .emoji {
      font-size: 24px;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
    }
    .emoji-code {
      font-size: 12px;
      color: #666;
    }
  </style>
</head>
<body>
  <h1>HTML Emojis</h1>
  
  <h2>Common Emojis</h2>
  <div class="emoji-grid">
    <div class="emoji">😀 <div class="emoji-code">😀</div></div>
    <div class="emoji">😂 <div class="emoji-code">😂</div></div>
    <div class="emoji">❤️ <div class="emoji-code">❤️</div></div>
    <div class="emoji">👍 <div class="emoji-code">👍</div></div>
    <div class="emoji">🎉 <div class="emoji-code">🎉</div></div>
    <div class="emoji">🚀 <div class="emoji-code">🚀</div></div>
    <div class="emoji">⭐ <div class="emoji-code">⭐</div></div>
    <div class="emoji">🎯 <div class="emoji-code">🎯</div></div>
  </div>
  
  <h2>Emojis with References</h2>
  <p>
    Smiling face: &#128512; <code>&amp;#128512;</code><br>
    Rocket: &#x1F680; <code>&amp;#x1F680;</code><br>
    Party popper: &#127881; <code>&amp;#127881;</code>
  </p>
  
  <h2>Emoji Sizes</h2>
  <p style="font-size: 16px">Small emoji 😀</p>
  <p style="font-size: 24px">Medium emoji 😀</p>
  <p style="font-size: 48px">Large emoji 😀</p>
  
  <h2>Emoji in CSS</h2>
  <p class="before-emoji">This paragraph has an emoji before it</p>
  
  <style>
    .before-emoji::before {
      content: "\\1F4AC\\0020"; /* 💬 */
      font-size: 24px;
    }
  </style>
</body>
</html>`}
            height={500}
          />
        </div>
      </>
    ),

    "HTML Charsets": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Charsets</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Charsets define character encoding for HTML documents:
          </p>
          
          <h4 className="font-semibold mt-6">Common Charsets:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">UTF-8</h5>
              <p>Unicode Transformation Format (recommended)</p>
              <pre className="mt-2">{'<meta charset="UTF-8">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">ISO-8859-1</h5>
              <p>Latin alphabet (legacy)</p>
              <pre className="mt-2">{'<meta charset="ISO-8859-1">'}</pre>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2">Windows-1252</h5>
              <p>Western European (legacy)</p>
              <pre className="mt-2">{'<meta charset="Windows-1252">'}</pre>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Charset Declaration:</h4>
          <pre className="bg-gray-800 text-gray-200 p-4 rounded mt-2">
{`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <!-- Always include charset in the first 1024 bytes -->
</head>
</html>`}
          </pre>
          
          <h4 className="font-semibold mt-6">Charset Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Charset Example</title>
</head>
<body>
  <h1>Character Encoding Examples</h1>
  
  <h2>UTF-8 Characters</h2>
  <p>
    English: Hello World!<br>
    Spanish: ¡Hola Mundo!<br>
    French: Bonjour le monde!<br>
    German: Hallo Welt!<br>
    Russian: Привет, мир!<br>
    Chinese: 你好，世界！<br>
    Japanese: こんにちは世界<br>
    Arabic: مرحبا بالعالم!<br>
    Emoji: 😀 🌍 🚀
  </p>
  
  <h2>HTML Entities</h2>
  <p>
    Copyright: &copy; &amp;copy;<br>
    Euro: &euro; &amp;euro;<br>
    Math: ∑ &amp;sum; π &amp;pi;
  </p>
  
  <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
    <p><strong>Best Practice:</strong> Always use UTF-8 encoding for modern websites to support all languages and symbols.</p>
  </div>
</body>
</html>`}
            height={450}
          />
        </div>
      </>
    ),

    "HTML URL Encode": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML URL Encoding</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            URL encoding converts characters to a format that can be transmitted over the internet:
          </p>
          
          <h4 className="font-semibold mt-6">Why Encode URLs?</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li>Replace unsafe ASCII characters</li>
            <li>Encode non-ASCII characters</li>
            <li>Include characters with special meaning in URLs</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Common Encoded Characters:</h4>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Character</th>
                  <th className="border p-2">Encoding</th>
                  <th className="border p-2">Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">Space</td>
                  <td className="border p-2"><code>%20</code> or <code>+</code></td>
                  <td className="border p-2">URLs and form data</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">!</td>
                  <td className="border p-2"><code>%21</code></td>
                  <td className="border p-2">Special characters</td>
                </tr>
                <tr>
                  <td className="border p-2">#</td>
                  <td className="border p-2"><code>%23</code></td>
                  <td className="border p-2">Fragment identifiers</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">$</td>
                  <td className="border p-2"><code>%24</code></td>
                  <td className="border p-2">Special characters</td>
                </tr>
                <tr>
                  <td className="border p-2">%</td>
                  <td className="border p-2"><code>%25</code></td>
                  <td className="border p-2">Encoding indicator</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">&amp;</td>
                  <td className="border p-2"><code>%26</code></td>
                  <td className="border p-2">Parameter separator</td>
                </tr>
                <tr>
                  <td className="border p-2">@</td>
                  <td className="border p-2"><code>%40</code></td>
                  <td className="border p-2">Email addresses</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h4 className="font-semibold mt-6">Encoding Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1>URL Encoding Examples</h1>
  
  <h2>Basic Encoding</h2>
  <p>
    Space: "Hello World" → Hello%20World<br>
    Ampersand: "A&B" → A%26B<br>
    Question Mark: "?search=term" → %3Fsearch%3Dterm
  </p>
  
  <h2>Special Characters</h2>
  <p>
    Hash: "#section" → %23section<br>
    Dollar: "$100" → %24100<br>
    Percent: "100%" → 100%25
  </p>
  
  <h2>Non-ASCII Characters</h2>
  <p>
    Chinese: "你好" → %E4%BD%A0%E5%A5%BD<br>
    Emoji: "😊" → %F0%9F%98%8A
  </p>
  
  <h2>Form Data Encoding</h2>
  <form action="/submit" method="get">
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" value="John Doe"><br>
    
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" value="john@example.com"><br>
    
    <label for="message">Message:</label>
    <textarea id="message" name="message">Hello, how are you?</textarea><br>
    
    <input type="submit" value="Submit">
  </form>
  
  <p>
    The form above will generate a URL like:<br>
    <code>/submit?name=John+Doe&email=john%40example.com&message=Hello%2C+how+are+you%3F</code>
  </p>
  
  <div class="bg-blue-50 border-l-4 border-blue-400 p-4 mt-4">
    <p><strong>Note:</strong> Modern browsers automatically encode URLs. Use <code>encodeURI()</code> and <code>encodeURIComponent()</code> in JavaScript for manual encoding.</p>
  </div>
</body>
</html>`}
            height={550}
          />
        </div>
      </>
    ),

    "HTML vs. XHTML": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML vs XHTML</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            XHTML is a stricter, XML-based version of HTML:
          </p>
          
          <h4 className="font-semibold mt-6">Key Differences:</h4>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Feature</th>
                  <th className="border p-2">HTML</th>
                  <th className="border p-2">XHTML</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">Document Type</td>
                  <td className="border p-2">text/html</td>
                  <td className="border p-2">application/xhtml+xml</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">Syntax</td>
                  <td className="border p-2">Forgiving</td>
                  <td className="border p-2">Strict XML syntax</td>
                </tr>
                <tr>
                  <td className="border p-2">Case Sensitivity</td>
                  <td className="border p-2">Case insensitive</td>
                  <td className="border p-2">Case sensitive (lowercase)</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">Tag Closing</td>
                  <td className="border p-2">Optional for some elements</td>
                  <td className="border p-2">Required for all elements</td>
                </tr>
                <tr>
                  <td className="border p-2">Attribute Values</td>
                  <td className="border p-2">Unquoted values allowed</td>
                  <td className="border p-2">Always quoted</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-2">Attribute Minimization</td>
                  <td className="border p-2">Allowed (e.g., disabled)</td>
                  <td className="border p-2">Not allowed (disabled="disabled")</td>
                </tr>
                <tr>
                  <td className="border p-2">Error Handling</td>
                  <td className="border p-2">Browsers try to render</td>
                  <td className="border p-2">Stops rendering on error</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h4 className="font-semibold mt-6">Comparison Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<body>
  <h1>HTML vs XHTML Examples</h1>
  
  <div style="display: flex; gap: 20px; flex-wrap: wrap;">
    <div style="flex: 1; min-width: 300px; border: 1px solid #ccc; padding: 15px;">
      <h2>HTML 5 Example</h2>
      <pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;title&gt;HTML Example&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello World&lt;/h1&gt;
  &lt;br&gt;
  &lt;input type=checkbox checked&gt;
  &lt;p&gt;This is a paragraph
&lt;/body&gt;
&lt;/html&gt;</pre>
      <p><strong>Features:</strong></p>
      <ul>
        <li>Loose syntax</li>
        <li>Uppercase tags allowed</li>
        <li>Unclosed tags allowed</li>
        <li>Unquoted attributes</li>
        <li>Minimized attributes</li>
      </ul>
    </div>
    
    <div style="flex: 1; min-width: 300px; border: 1px solid #ccc; padding: 15px;">
      <h2>XHTML 1.0 Example</h2>
      <pre>&lt;!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd"&gt;
&lt;html xmlns="http://www.w3.org/1999/xhtml"&gt;
&lt;head&gt;
  &lt;title&gt;XHTML Example&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello World&lt;/h1&gt;
  &lt;br /&gt;
  &lt;input type="checkbox" checked="checked" /&gt;
  &lt;p&gt;This is a paragraph&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
      <p><strong>Features:</strong></p>
      <ul>
        <li>Strict XML syntax</li>
        <li>All lowercase tags</li>
        <li>All tags properly closed</li>
        <li>All attributes quoted</li>
        <li>No minimized attributes</li>
      </ul>
    </div>
  </div>
  
  <div class="bg-green-50 border-l-4 border-green-400 p-4 mt-4">
    <p><strong>Modern Practice:</strong> Use HTML5 for all new projects. XHTML is largely obsolete but understanding it helps with XML-based technologies.</p>
  </div>
</body>
</html>`}
            height={600}
          />
        </div>
      </>
    ),

    "HTML Forms": (
      <>
        <h3 className="text-2xl font-bold mb-4 text-blue-600">HTML Forms</h3>
        <div className="prose prose-lg max-w-none">
          <p>
            Forms collect user input for submission to a server:
          </p>
          
          <h4 className="font-semibold mt-6">Form Elements:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<form>'}</code></h5>
              <p>Container for form elements</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<input>'}</code></h5>
              <p>Various input types (text, email, etc.)</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<textarea>'}</code></h5>
              <p>Multi-line text input</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<select>'}</code></h5>
              <p>Dropdown selection list</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<button>'}</code></h5>
              <p>Clickable button</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<label>'}</code></h5>
              <p>Caption for form elements</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<fieldset>'}</code></h5>
              <p>Groups related elements</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<legend>'}</code></h5>
              <p>Caption for fieldset</p>
            </div>
            <div className="border p-4 rounded-lg">
              <h5 className="font-bold mb-2"><code>{'<datalist>'}</code></h5>
              <p>Predefined options for input</p>
            </div>
          </div>
          
          <h4 className="font-semibold mt-6">Form Attributes:</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li><code>action</code> - URL to send form data</li>
            <li><code>method</code> - HTTP method (GET or POST)</li>
            <li><code>enctype</code> - Encoding type for POST</li>
            <li><code>autocomplete</code> - Enable/disable autocomplete</li>
            <li><code>novalidate</code> - Disable browser validation</li>
          </ul>
          
          <h4 className="font-semibold mt-6">Form Example:</h4>
          <LiveHtmlEditor 
            initialCode={`<!DOCTYPE html>
<html>
<head>
  <style>
    .form-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background-color: #f9f9f9;
    }
    .form-group {
      margin-bottom: 15px;
    }
    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }
    input[type="text"],
    input[type="email"],
    input[type="password"],
    input[type="date"],
    input[type="number"],
    select,
    textarea {
      width: 100%;
      padding: 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
    fieldset {
      border: 1px solid #ccc;
      border-radius: 4px;
      padding: 10px;
      margin-bottom: 15px;
    }
    legend {
      padding: 0 5px;
      font-weight: bold;
    }
    button {
      background-color: #4CAF50;
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    button:hover {
      background-color: #45a049;
    }
  </style>
</head>
<body>
  <div class="form-container">
    <h1>Registration Form</h1>
    <form action="/submit" method="post" enctype="application/x-www-form-urlencoded">
      <div class="form-group">
        <label for="name">Full Name:</label>
        <input type="text" id="name" name="name" required>
      </div>
      
      <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>
      </div>
      
      <div class="form-group">
        <label for="password">Password:</label>
        <input type="password" id="password" name="password" required minlength="8">
      </div>
      
      <div class="form-group">
        <label for="phone">Phone:</label>
        <input type="tel" id="phone" name="phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" placeholder="123-456-7890">
      </div>
      
      <div class="form-group">
        <label for="birthdate">Date of Birth:</label>
        <input type="date" id="birthdate" name="birthdate">
      </div>
      
      <fieldset>
        <legend>Gender</legend>
        <div>
          <input type="radio" id="male" name="gender" value="male">
          <label for="male">Male</label>
        </div>
        <div>
          <input type="radio" id="female" name="gender" value="female">
          <label for="female">Female</label>
        </div>
        <div>
          <input type="radio" id="other" name="gender" value="other">
          <label for="other">Other</label>
        </div>
      </fieldset>
      
      <div class="form-group">
        <label for="country">Country:</label>
        <select id="country" name="country">
          <option value="">Select a country</option>
          <option value="us">United States</option>
          <option value="ca">Canada</option>
          <option value="uk">United Kingdom</option>
          <option value="au">Australia</option>
          <option value="other">Other</option>
        </select>
      </div>
      
      <div class="form-group">
        <label for="interests">Interests:</label>
        <div>
          <input type="checkbox" id="sports" name="interests" value="sports">
          <label for="sports">Sports</label>
        </div>
        <div>
          <input type="checkbox" id="music" name="interests" value="music">
          <label for="music">Music</label>
        </div>
        <div>
          <input type="checkbox" id="books" name="interests" value="books">
          <label for="books">Books</label>
        </div>
      </div>
      
      <div class="form-group">
        <label for="bio">Bio:</label>
        <textarea id="bio" name="bio" rows="4"></textarea>
      </div>
      
      <div class="form-group">
        <label for="avatar">Profile Picture:</label>
        <input type="file" id="avatar" name="avatar" accept="image/*">
      </div>
      
      <button type="submit">Register</button>
      <button type="reset">Reset</button>
    </form>
  </div>
</body>
</html>`}
            height={800}
          />
        </div>
      </>
    ),
  },

  
}


  

export default ContentMap;