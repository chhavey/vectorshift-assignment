import { useState, useEffect, useCallback } from 'react';
import { useStore } from './store';

const ResultModal = ({ result, onClose }) => (
  <div className="fixed inset-0 z-9999 flex items-center justify-center bg-[rgba(15,19,26,0.45)] backdrop-blur-sm">
    <div className="relative w-full max-w-sm rounded-[28px] border border-[rgba(89,71,37,0.14)] bg-(--color-cream) p-7 shadow-[0_32px_80px_rgba(15,19,26,0.18)]">
      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-(--color-brown)">
        Pipeline Result
      </p>
      <h2 className="font-title mb-6 text-3xl leading-none tracking-tight text-(--color-ink)">
        {result.is_dag ? "Valid pipeline." : "Cycle detected."}
      </h2>

      <div className="flex flex-col gap-3">
        <Stat label="Nodes" value={result.num_nodes} />
        <Stat label="Edges" value={result.num_edges} />
        <Stat
          label="Is DAG"
          value={result.is_dag ? "Yes" : "No"}
          accent={result.is_dag}
        />
      </div>

      <button
        onClick={onClose}
        className="mt-7 w-full rounded-2xl bg-(--color-accent) py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#5f60df]"
      >
        Close
      </button>
    </div>
  </div>
);

const Stat = ({ label, value, accent }) => (
  <div className="flex items-center justify-between rounded-xl border border-[rgba(89,71,37,0.12)] bg-white/60 px-4 py-3">
    <span className="text-sm text-[rgba(15,19,26,0.55)]">{label}</span>
    <span className={`font-title text-xl leading-none tracking-tight ${accent ? "text-(--color-accent)" : "text-(--color-ink)"}`}>
      {value}
    </span>
  </div>
);

export const SubmitButton = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const { nodes, edges } = useStore();

  const handleRun = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const base = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_URL_LOCAL;
      const res = await fetch(`${base}/pipelines/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      setResult(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [nodes, edges, loading]);

  // ⌘+Enter / Ctrl+Enter shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleRun]);

  return (
    <>
      <div className="flex shrink-0 flex-col items-center justify-center gap-1.5">
        <button
          onClick={handleRun}
          disabled={loading}
          className="group flex items-center gap-2 rounded-2xl bg-(--color-accent) px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_12px_26px_rgba(109,110,238,0.24)] transition hover:-translate-y-0.5 hover:bg-[#5f60df] disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-[rgba(109,110,238,0.22)]"
        >
          <svg width="10" height="11" viewBox="0 0 10 11" fill="none" className={`transition ${loading ? 'animate-spin' : 'group-hover:translate-x-0.5'}`}>
            {loading
              ? <circle cx="5" cy="5.5" r="4" stroke="white" strokeWidth="1.5" strokeDasharray="12" strokeLinecap="round" />
              : <path d="M1 1.5L9 5.5L1 9.5V1.5Z" fill="white" />}
          </svg>
          {loading ? 'Running…' : 'Run Pipeline'}
        </button>
        <p className="text-[10px] font-medium text-[rgba(15,19,26,0.42)]">⌘ + Enter</p>
      </div>

      {error && (
        <div className="fixed bottom-6 left-1/2 z-9999 -translate-x-1/2 rounded-2xl border border-red-200 bg-white px-5 py-3 text-sm text-red-600 shadow-lg">
          {error}
        </div>
      )}

      {result && <ResultModal result={result} onClose={() => setResult(null)} />}
    </>
  );
};
