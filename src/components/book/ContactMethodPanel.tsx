import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import type { ConsultationMethodId } from "@/data/consultation";
import styles from "./booking.module.css";

export default function ContactMethodPanel({
  methodId,
}: {
  methodId: Exclude<ConsultationMethodId, "online">;
}) {
  return (
    <div className={styles.direct}>
      {methodId === "phone" ? (
        <a href={`tel:${company.contact.telMobile}`}>
          Call {company.contact.mobile} <ArrowUpRight size={16} aria-hidden />
        </a>
      ) : (
        <a href="https://www.google.com/maps/search/?api=1&query=Target+International+Education+Pokhara+Nepal"
           target="_blank" rel="noopener noreferrer">
          {company.location} <ArrowUpRight size={16} aria-hidden />
          <span className="sr-only">Open in Google Maps</span>
        </a>
      )}
      <p>{methodId === "phone"
        ? "Or request a callback below. Include your number if you use email."
        : "Request a time below before visiting our Pokhara office."}</p>
    </div>
  );
}
