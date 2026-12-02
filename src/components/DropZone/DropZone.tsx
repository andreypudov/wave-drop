"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./DropZone.module.css";

interface Props {
  busy: boolean;
  onFile: (file: File) => void;
}

export function DropZone({ busy, onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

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

  function accept(files: FileList | null) {
    const file = files?.[0];
    if (file && !busy) onFile(file);
  }

  return (
    <button
      type="button"
      className={styles.zone}
      data-dragging={dragging || undefined}
      disabled={busy}
      onClick={() => inputRef.current?.click()}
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
        accept(e.dataTransfer.files);
      }}
    >
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
      </svg>
      {busy ? (
        <span className={styles.title}>Reading file…</span>
      ) : (
        <>
          <span className={styles.title}>
            <span className={styles.pointerFine}>Drop a file here or click to browse</span>
            <span className={styles.pointerCoarse}>Tap to choose a file</span>
          </span>
          <span className={styles.hint}>Any file type, one file at a time</span>
        </>
      )}
      <input
        ref={inputRef}
        type="file"
        hidden
        tabIndex={-1}
        onChange={(e) => {
          accept(e.target.files);
          e.target.value = "";
        }}
      />
    </button>
  );
}
