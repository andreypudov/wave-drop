export interface FileInfo {
  name: string;
  size: number;
  type: string;
  lastModified: number;
  sha256: string;
  headHex: string;
}

const HEAD_BYTES = 32;

export async function inspectFile(file: File): Promise<FileInfo> {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);

  return {
    name: file.name,
    size: file.size,
    type: file.type,
    lastModified: file.lastModified,
    sha256: toHex(new Uint8Array(digest)),
    headHex: toHex(new Uint8Array(buffer, 0, Math.min(HEAD_BYTES, buffer.byteLength)), " "),
  };
}

export function formatBytes(bytes: number): string {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return unit === 0 ? `${bytes} B` : `${value.toFixed(2)} ${units[unit]}`;
}

function toHex(bytes: Uint8Array, separator = ""): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(separator);
}
