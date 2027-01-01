"use client";

import Image from "next/image";
import { useState } from "react";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { consultationMethods, type ConsultationMethodId } from "@/data/consultation";
import ConsultationMethods from "./ConsultationMethods";
import OnlineScheduler from "./OnlineScheduler";
import ContactMethodPanel from "./ContactMethodPanel";
import type { Choice } from "./topics";
import styles from "./booking.module.css";

type Props = {
  initialTopic?: string;
  initialCountry?: string;
  exams: Choice[];
  destinations: Choice[];
};

export default function BookConsultation(props: Props) {
  const [selected, setSelected] = useState<ConsultationMethodId>("online");
  const method = consultationMethods.find(item => item.id === selected)!;
  const { contact } = company;

  return (
    <div className={styles.scene}>
      <Image className={styles.mountains} src="/gallery/himalaya.webp" alt="" fill unoptimized priority />
      <div className={`container-x ${styles.layout}`}>
        <header className={styles.intro}>
          <p className={styles.kicker}><MapPin size={16} aria-hidden /> Pokhara, Nepal</p>
          <h1>Let’s talk about<br /><span>studying abroad.</span></h1>
          <p className={styles.lead}>
            Bring your questions about courses, scholarships or test preparation.
            A TIE counsellor will help you decide what to do next.
          </p>
        </header>
        <section className={styles.panel} aria-labelledby="consultation-heading">
          <div className={styles.heading}>
            <h2 id="consultation-heading">Free consultation</h2>
            <span className={styles.duration} aria-live="polite">
              <Clock3 size={15} aria-hidden />{method.duration}
            </span>
          </div>
          <ConsultationMethods selectedId={selected} onSelect={setSelected} />
          <div id="consultation-options">
            {selected !== "online" && <ContactMethodPanel methodId={selected} />}
            <OnlineScheduler {...props} methodId={selected} />
          </div>
        </section>
        <div className={styles.contact}>
          <a href={`tel:${contact.telMobile}`}><Phone size={16} aria-hidden />{contact.mobile}</a>
          <a href={`mailto:${contact.email}`}><Mail size={17} aria-hidden />{contact.email}</a>
        </div>
      </div>
    </div>
  );
}
