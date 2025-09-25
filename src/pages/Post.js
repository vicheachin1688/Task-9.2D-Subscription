import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Controlled as CodeMirror } from "react-codemirror2";
import "codemirror/lib/codemirror.css";
import "codemirror/mode/javascript/javascript";
import "codemirror/theme/neo.css";

export default function Post() {
  const [form, setForm] = useState({ title: "", body: "" });
  const [code, setCode] = useState("// write some code…");

  return (
    <div className="container">
      <h2 className="page-title">Create a Post</h2>

      <label>Title</label>
      <input
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        placeholder="Post title"
      />

      <div className="grid-2" style={{marginTop:16}}>
        <div>
          <h3>Markdown (write)</h3>
          <textarea
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            rows={12}
            placeholder="Write markdown here…"
          />
        </div>
        <div>
          <h3>Preview</h3>
          <div className="markdown-body">
            <ReactMarkdown>{form.body}</ReactMarkdown>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <h3>Code (react-codemirror2)</h3>
        <CodeMirror
          value={code}
          options={{ mode: "javascript", lineNumbers: true, theme:"neo" }}
          onBeforeChange={(editor, data, value) => setCode(value)}
        />
      </div>

      <button className="btn btn-primary" style={{ marginTop: 16 }}>Save Post</button>
    </div>
  );
}
