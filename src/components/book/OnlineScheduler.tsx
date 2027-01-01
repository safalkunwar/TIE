"use client";

import { useEffect, useState, type SyntheticEvent } from "react";
import { Check, Copy, Mail } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { company } from "@/data/company";
import type { ConsultationMethodId } from "@/data/consultation";
import { consultationTopics, type Choice } from "./topics";
import styles from "./booking.module.css";

function nepalToday() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  return ["year", "month", "day"].map(key => parts.find(p => p.type === key)?.value).join("-");
}

const requests = {
  online: "a video call",
  office: "an office visit",
  phone: "a callback",
};

function RequestPreview({ text }: { text: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  useEffect(() => setStatus("ready"), [text]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <details className={styles.preview} onToggle={() => setStatus("ready")}>
      <summary>Preview and copy your request</summary>
      <p>{text}</p>
      <button type="button" onClick={copy}>
        {status === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        <span aria-live="polite">{status === "copied" ? "Copied" : "Copy request"}</span>
      </button>
      {status === "manual" && <span role="status">Select the text above and copy it manually.</span>}
    </details>
  );
}

type Props = {
  methodId: ConsultationMethodId;
  exams: Choice[];
  destinations: Choice[];
  initialTopic?: string;
  initialCountry?: string;
};

export default function OnlineScheduler({ methodId, exams, destinations, initialTopic, initialCountry }: Props) {
  const [date, setDate] = useState("");
  const [invalidDate, setInvalidDate] = useState(false);
  const [time, setTime] = useState("");
  const [topic, setTopic] = useState(initialTopic ?? consultationTopics[0].slug);
  const [country, setCountry] = useState(initialCountry ?? "");
  const [earliest, setEarliest] = useState("");

  useEffect(() => {
    // The page can stay open overnight, including in a different time zone.
    const refresh = () => setEarliest(nepalToday());
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  function readDate(event: SyntheticEvent<HTMLInputElement>) {
    setDate(event.currentTarget.value);
    setInvalidDate(event.currentTarget.validity.badInput);
  }

  function checkDate(event: SyntheticEvent<HTMLAnchorElement>) {
    const today = nepalToday();
    if (date && date < today) {
      event.preventDefault();
      setEarliest(today);
    }
  }

  const dateError = invalidDate
    ? "Enter a complete date or clear the field."
    : date && date < earliest ? "Choose today or a future date." : "";
  const exam = exams.find(item => item.slug === topic);
  const subject = exam
    ? (exam.slug === "japanese-language" ? "Japanese language classes" : `${exam.name} preparation`)
    : consultationTopics.find(item => item.slug === topic)!.name.toLowerCase();
  const destination = destinations.find(item => item.slug === country)?.name;
  const draft = [
    `Hello TIE Nepal, I’d like to request ${requests[methodId]} for a free consultation about ${subject}.`,
    destination && `My preferred study destination is ${destination}.`,
    date && `My preferred date is ${date}.`,
    time && `My preferred time is ${time} (Nepal time).`,
    methodId === "online"
      ? "Could you confirm an available time and share the meeting link?"
      : "Could you confirm an available time?",
  ].filter(Boolean).join(" ");
  const message = encodeURIComponent(draft);

  return (
    <div>
      <div className={styles.fields}>
        <label className={styles.full}>
          What would you like to discuss?
          <select name="topic" value={topic} onChange={event => setTopic(event.target.value)}>
            {consultationTopics.map(({slug, name}) => <option key={slug} value={slug}>{name}</option>)}
            <optgroup label="Test and language classes">
              {exams.map(({slug, name}) => <option key={slug} value={slug}>{name}</option>)}
            </optgroup>
          </select>
        </label>
        {destinations.length > 0 && (
          <label className={styles.full}>
            Study destination
            <select name="country" value={country} onChange={event => setCountry(event.target.value)}>
              <option value="">Still deciding</option>
              {destinations.map(({slug, name}) => <option key={slug} value={slug}>{name}</option>)}
            </select>
          </label>
        )}
        <label>
          Preferred date
          <input type="date" name="date" min={earliest} aria-invalid={Boolean(dateError)}
            aria-describedby={dateError ? "date-error" : "schedule-help"}
            onInput={readDate} onBlur={readDate} />
        </label>
        <label>
          Preferred time
          <select name="time" value={time} onChange={event => setTime(event.target.value)} aria-describedby="schedule-help">
            <option value="">Any time</option>
            {["Morning", "Early afternoon", "Late afternoon"].map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <p className={styles.note} id="schedule-help">Date and time are optional. All times are in Nepal time.</p>
      {dateError ? <p role="alert" id="date-error" className={styles.error}>{dateError}</p> : (
        <>
          <div className={styles.actions}>
            <a href={`https://wa.me/${company.contact.whatsapp}?text=${message}`} onClick={checkDate}
              target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" className="h-5 w-5" />Continue to WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${company.contact.email}?subject=Free%20consultation&body=${message}`} onClick={checkDate}>
              <Mail size={18} aria-hidden />Use email
            </a>
          </div>
          <p className={styles.disclaimer}>
            Send the draft in your chosen app. Your counsellor will reply to confirm a time.
          </p>
          <RequestPreview text={draft} />
        </>
      )}
    </div>
  );
}
