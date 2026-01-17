import React, { useEffect, useState } from "react";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import Toolbar from "./components/Toolbar";
import "./styles.css";

function App() {
  const [markdown, setMarkdown] = useState("# Welcome to Markdown Editor");

  useEffect(() => {
  const saved = localStorage.getItem("markdown");
  if (saved) setMarkdown(saved);
}, []);

useEffect(() => {
  localStorage.setItem("markdown", markdown);
}, [markdown]);
  return (
    <div className="container">
      <Toolbar setMarkdown={setMarkdown} />
      <div className="editor-preview">
        <Editor markdown={markdown} setMarkdown={setMarkdown} />
        <Preview markdown={markdown} />
      </div>
    </div>
  );
}

export default App;
