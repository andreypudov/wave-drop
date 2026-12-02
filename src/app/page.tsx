import { DropZone } from "@/components/DropZone";

export default function Home() {
  return (
    <main>
      <h1>WaveDrop</h1>
      <p className="subtitle">Drop a file to inspect it. Nothing leaves your browser.</p>
      <DropZone />
    </main>
  );
}
