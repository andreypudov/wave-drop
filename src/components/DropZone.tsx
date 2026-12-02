"use client";

import { useEffect, useRef, useState } from "react";
import { formatBytes, inspectFile, type FileInfo } from "@/lib/fileInfo";

export function DropZone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [files, setFiles] = useState<FileInfo[]>([]);

  // A file dropped outside the zone would otherwise make the browser navigate to it.
  useEffect(() => {
    const block = (e: DragEvent) => e.preventDefault();
    window.addEventListener("dragover", block);
    window.addEventListener("drop", block);
    return () => {
      window.removeEventListener("dragover", block);
      window.removeEventListener("drop", block);
    };
  }, []);

  async function handleFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    setBusy(true);
    setError(null);
    try {
      setFiles(await Promise.all(Array.from(list, inspectFile)));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div
        className={`dropzone${dragging ? " dragging" : ""}`}
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          void handleFiles(e.dataTransfer.files);
        }}
      >
        {busy ? "Reading…" : "Drop a file here, or click to choose"}
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          onChange={(e) => {
            void handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p className="error">{error}</p>}

      {files.map((f) => (
        <dl className="info" key={`${f.name}-${f.sha256}`}>
          <dt>Name</dt>
          <dd>{f.name}</dd>
          <dt>Size</dt>
          <dd>
            {formatBytes(f.size)} ({f.size.toLocaleString()} bytes)
          </dd>
          <dt>Type</dt>
          <dd>{f.type || "unknown"}</dd>
          <dt>Modified</dt>
          <dd>{new Date(f.lastModified).toLocaleString()}</dd>
          <dt>SHA-256</dt>
          <dd className="mono">{f.sha256}</dd>
          <dt>First bytes</dt>
          <dd className="mono">{f.headHex || "(empty file)"}</dd>
        </dl>
      ))}
    </>
  );
}
