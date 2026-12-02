import { Transfer } from "@/components/Transfer/Transfer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <svg className={styles.logo} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />
          </svg>
          <span className={styles.name}>WaveDrop</span>
          <span className={styles.badge}>Prototype</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Send a file</h1>
          <p>Transfer data to a nearby device through its camera or microphone. No network needed.</p>
        </div>
        <Transfer />
      </main>

      <footer className={styles.footer}>Files are processed locally and never leave this device.</footer>
    </div>
  );
}
