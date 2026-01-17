const Toolbar = ({ setMarkdown }) => {
  const insertText = (syntax) => {
    setMarkdown((prev) => prev + syntax);
  };

  return (
    <div className="toolbar">
      <button onClick={() => insertText("**Bold**")}>Bold</button>
      <button onClick={() => insertText("_Italic_")}>Italic</button>
      <button onClick={() => insertText("`Code`")}>Code</button>
      <button onClick={() => insertText("\n```js\ncode\n```\n")}>
        Code Block
      </button>
      <button onClick={() => insertText("\n- List Item")}>List</button>
    </div>
  );
};

export default Toolbar;
