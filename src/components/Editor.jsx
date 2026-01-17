const Editor = ({ markdown, setMarkdown }) => {
  return (
    <textarea
      className="editor"
      value={markdown}
      onChange={(e) => setMarkdown(e.target.value)}
      placeholder="Write Markdown here..."
    />
  );
};

export default Editor;
