import { MapPin, Phone, Video } from "lucide-react";
import type { ConsultationMethodId } from "@/data/consultation";
import styles from "./booking.module.css";

const options = [
  { id: "online", name: "Video call", Icon: Video },
  { id: "office", name: "Office visit", Icon: MapPin },
  { id: "phone", name: "Phone", Icon: Phone },
] as const;

type Props = {
  selectedId: ConsultationMethodId;
  onSelect: (id: ConsultationMethodId) => void;
};

export default function ConsultationMethods({ selectedId, onSelect }: Props) {
  return (
    <div className={styles.methods} role="group" aria-label="How would you like to meet?">
      {options.map(({ id, name, Icon }) => (
        <button
          type="button"
          key={id}
          aria-pressed={id === selectedId}
          aria-controls="consultation-options"
          onClick={() => onSelect(id)}
        >
          <Icon size={18} aria-hidden />
          {name}
        </button>
      ))}
    </div>
  );
}
