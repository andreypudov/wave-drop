import { formatBytes, type FileInfo } from "@/lib/fileInfo";
import styles from "./FileDetails.module.css";

interface Props {
  file: FileInfo;
  onClear: () => void;
}

export function FileDetails({ file, onClear }: Props) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
        </svg>
        <div className={styles.title}>
          <h3 className={styles.name}>{file.name}</h3>
          <p className={styles.size}>{formatBytes(file.size)}</p>
        </div>
        <button type="button" className={styles.clear} onClick={onClear}>
          Change file
        </button>
      </header>

      <dl className={styles.details}>
        <div>
          <dt>Size</dt>
          <dd>{file.size.toLocaleString()} bytes</dd>
        </div>
        <div>
          <dt>Type</dt>
          <dd>{file.type || "Unknown"}</dd>
        </div>
        <div>
          <dt>Modified</dt>
          <dd>{new Date(file.lastModified).toLocaleString()}</dd>
        </div>
        <div>
          <dt>SHA-256</dt>
          <dd className={styles.mono}>{file.sha256}</dd>
        </div>
        <div>
          <dt>First bytes</dt>
          <dd className={styles.mono}>{file.headHex || "Empty file"}</dd>
        </div>
      </dl>
    </article>
  );
}
