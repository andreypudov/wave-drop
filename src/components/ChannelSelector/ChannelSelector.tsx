import { CHANNELS, type ChannelId } from "@/lib/channels";
import styles from "./ChannelSelector.module.css";

interface Props {
  value: ChannelId;
  onChange: (channel: ChannelId) => void;
}

export function ChannelSelector({ value, onChange }: Props) {
  return (
    <fieldset className={styles.selector}>
      <legend className={styles.legend}>Transfer channel</legend>
      {CHANNELS.map((channel) => (
        <label key={channel.id} className={styles.option}>
          <input
            type="radio"
            name="channel"
            value={channel.id}
            checked={value === channel.id}
            disabled={!channel.available}
            onChange={() => onChange(channel.id)}
          />
          <ChannelIcon id={channel.id} />
          <span className={styles.text}>
            <span className={styles.label}>
              {channel.label}
              {!channel.available && <span className={styles.soon}>Soon</span>}
            </span>
            <span className={styles.description}>{channel.description}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

function ChannelIcon({ id }: { id: ChannelId }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {id === "visual" && (
        <>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </>
      )}
      {id === "audio" && <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />}
      {id === "both" && (
        <>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4M7 10h2l1.5-2.5 3 5L15 10h2" />
        </>
      )}
    </svg>
  );
}
