export type ChannelId = "visual" | "audio" | "both";

export interface Channel {
  id: ChannelId;
  label: string;
  description: string;
  available: boolean;
}

export const CHANNELS: readonly Channel[] = [
  { id: "visual", label: "Visual", description: "Screen to camera", available: true },
  { id: "audio", label: "Audio", description: "Speaker to microphone", available: false },
  { id: "both", label: "Both", description: "Visual and audio at once", available: false },
];

export const DEFAULT_CHANNEL: ChannelId = "visual";
