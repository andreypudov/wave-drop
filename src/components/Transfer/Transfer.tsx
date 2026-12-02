"use client";

import { useState } from "react";
import { ChannelSelector } from "@/components/ChannelSelector/ChannelSelector";
import { DropZone } from "@/components/DropZone/DropZone";
import { FileDetails } from "@/components/FileDetails/FileDetails";
import { DEFAULT_CHANNEL, type ChannelId } from "@/lib/channels";
import { inspectFile, type FileInfo } from "@/lib/fileInfo";
import styles from "./Transfer.module.css";

export function Transfer() {
  const [channel, setChannel] = useState<ChannelId>(DEFAULT_CHANNEL);
  const [file, setFile] = useState<FileInfo | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(selected: File) {
    setBusy(true);
    setError(null);
    try {
      setFile(await inspectFile(selected));
    } catch (e) {
      setFile(null);
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.transfer}>
      <section className={styles.step}>
        <h2 className={styles.heading}>Channel</h2>
        <ChannelSelector value={channel} onChange={setChannel} />
      </section>

      <section className={styles.step}>
        <h2 className={styles.heading}>File</h2>
        {file ? (
          <FileDetails file={file} onClear={() => setFile(null)} />
        ) : (
          <DropZone busy={busy} onFile={handleFile} />
        )}
        {error && (
          <p className={styles.error} role="alert">
            Could not read the file: {error}
          </p>
        )}
      </section>
    </div>
  );
}
