import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import api from "../services/api";
import ResultTable from "../components/ResultTable";

export default function ProblemDetail() {
  const { seqId } = useParams(); 
  const [problem, setProblem] = useState(null);
  const [query, setQuery] = useState("SELECT * FROM users;");
  const [rows, setRows] = useState([]);
  const [hint, setHint] = useState("");
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        
        const res = await api.get(`/assignments/seq/${seqId}`);
        setProblem(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch problem. Make sure the seqId is valid.");
      }
    };

    fetchProblem();
  }, [seqId]);

  const runQuery = async () => {
    try {
      setRunning(true);
      setError("");
      setRows([]);

      const res = await api.post("/execution/run", {
        assignmentId: problem._id,
        query,
      });

      setRows(res.data.rows || []);
    } catch (err) {
      setError(err.response?.data?.message || "Query execution failed");
    } finally {
      setRunning(false);
    }
  };

  const getHint = async () => {
    try {
      setHint("");
      setError("");

      if (!query || query.trim() === "") {
        setError("Please enter a query to get a hint.");
        return;
      }

      const res = await api.post(`/assignments/${problem._id}/hint`, { query });

      if (res.data?.hint) setHint(res.data.hint);
      else setError("Hint could not be generated. Try again later.");
    } catch (err) {
      console.error("Hint request failed:", err);
      if (err.response) setError(err.response.data?.message || "Server error while generating hint.");
      else if (err.request) setError("No response from server. Check your network.");
      else setError("An unexpected error occurred.");
    }
  };

  if (!problem)
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        color: "rgba(255,255,255,0.5)",
        fontSize: "16px",
        fontFamily: "sans-serif",
      }}>
        Loading problem...
      </div>
    );

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      fontFamily: "sans-serif",
      overflow: "hidden",
    }}>
      <div style={{
        width: "38%",
        padding: "32px 28px",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}>
        <span style={{
          padding: "4px 12px",
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          borderRadius: "20px",
          fontSize: "12px",
          fontWeight: "600",
          color: "#fff",
          width: "fit-content",
        }}>
          SQL Challenge
        </span>

        <h2 style={{ color: "#fff", margin: 0 }}>{problem.title}</h2>

        <div>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", textTransform: "uppercase" }}>
            Problem Statement
          </p>
          <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: "1.6" }}>
            {problem.question || problem.description}
          </p>
        </div>
      </div>

      <div style={{
        flex: 1,
        padding: "32px 28px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        overflowY: "auto",
      }}>
        <div style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "16px",
          overflow: "hidden",
        }}>
          <div style={{
            padding: "12px 16px",
            background: "rgba(0,0,0,0.2)",
            color: "rgba(255,255,255,0.5)",
            fontSize: "12px",
            textTransform: "uppercase",
          }}>
            Query Editor
          </div>

          <Editor
            height="220px"
            defaultLanguage="sql"
            value={query}
            onChange={(v) => setQuery(v || "")}
            theme="vs-dark"
            options={{ fontSize: 14, minimap: { enabled: false }, scrollBeyondLastLine: false }}
          />
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={runQuery}
            disabled={running}
            style={{
              flex: 1,
              padding: "12px",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              opacity: running ? 0.7 : 1,
            }}
          >
            {running ? " Running..." : "▶ Run Query"}
          </button>

          <button
            onClick={getHint}
            style={{
              flex: 1,
              padding: "12px",
              background: "rgba(255,255,255,0.06)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "12px",
              cursor: "pointer",
            }}
          >
            Get Hint
          </button>
        </div>

        {error && <div style={{ color: "#ff6b6b", fontSize: "14px" }}>{error}</div>}

        {hint && <div style={{
          background: "rgba(102,126,234,0.1)",
          border: "1px solid rgba(102,126,234,0.3)",
          borderRadius: "12px",
          padding: "14px",
          color: "#fff",
        }}>{hint}</div>}

        {rows.length > 0 && <div style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "16px",
          padding: "16px",
        }}>
          <div style={{ marginBottom: "10px", color: "#aaa" }}>
            Query Results — {rows.length} row{rows.length !== 1 ? "s" : ""}
          </div>
          <ResultTable rows={rows} />
        </div>}
      </div>
    </div>
  );
}