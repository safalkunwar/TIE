"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Columns2, X } from "lucide-react";
import { testPrepPrograms, type TestPrepProgram } from "@/data/testPrep";
import styles from "@/app/test-prep/prep.module.css";

const filters = ["All programs", "English tests", "Admissions", "Japanese"];
function category(slug: string) {
  if (["ielts", "toefl", "pte"].includes(slug)) return 1;
  return slug === "japanese-language" ? 3 : 2;
}

function ProgramInfo({ program }: { program: TestPrepProgram }) {
  return (
    <>
      <div className={styles.infoHeader}>
        <Image unoptimized width={74} height={74} src={"/prep/" + program.slug + ".webp"} alt="" />
        <h2 id="program-title">{program.name}</h2>
      </div>
      <p>{program.whoFor}</p>
      <dl className={styles.stats}>
        <div><dt>Test duration</dt><dd>{program.duration}</dd></div>
        <div><dt>Scoring</dt><dd>{program.scoreScale}</dd></div>
      </dl>
      <h3>Format</h3>
      <p>{program.format}</p>
      <h3>What you’ll practise</h3>
      <ul>
        {program.focus.map(line => <li key={line}><Check size={17} />{line}</li>)}
      </ul>
      {program.sections.map(section => (
        <div key={section.heading}><h3>{section.heading}</h3><p>{section.body}</p></div>
      ))}
      <a className={styles.source} target="_blank" rel="noopener noreferrer" href={program.sourceUrl}>
        Official guide from {program.sourceLabel} <ArrowUpRight size={15} />
      </a>
    </>
  );
}

const comparisonRows = [
  ["whoFor", "Who it suits"], ["format", "Format"], ["duration", "Test duration"], ["scoreScale", "Scoring"],
] as const;

function ComparePrograms({ programs }: { programs: TestPrepProgram[] }) {
  const [pair, setPair] = useState([programs[0], programs[1] ?? testPrepPrograms[0]]);
  return (
    <>
      <h2 id="program-title">Compare programs</h2>
      <p>Check which tests your university accepts before booking an exam.</p>
      <div className={styles.compare}>
        {pair.map((program, i) => (
          <select key={i} aria-label={"Program " + (i + 1)} value={program.slug}
            onChange={e => {
              const next = [...pair];
              next[i] = testPrepPrograms.find(p => p.slug === e.target.value)!;
              setPair(next);
            }}>
            {testPrepPrograms.map(p => <option key={p.slug} value={p.slug} disabled={p === pair[1-i]}>{p.name}</option>)}
          </select>
        ))}
        {comparisonRows.map(([key, label]) => (
          <div key={key} className="contents">
            <h3 className="col-span-2">{label}</h3>
            {pair.map(p => <p key={p.slug}>{p[key]}</p>)}
          </div>
        ))}
      </div>
    </>
  );
}

export default function ProgramDirectory() {
  const modal = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState(0);
  const [selected, setSelected] = useState<TestPrepProgram | null>(null);
  const programs = testPrepPrograms.filter(p => !filter || category(p.slug) === filter);
  function open(program: TestPrepProgram | null) {
    setSelected(program);
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }

  return (
    <section id="programs" className={"container-x " + styles.directory} aria-labelledby="programs-title">
      <div className={styles.heading}>
        <h2 id="programs-title">Choose your program</h2>
        <div className={styles.filters} role="group" aria-label="Filter programs">
          {filters.map((label, i) => (
            <button type="button" key={label} onClick={() => setFilter(i)} aria-pressed={filter === i}>{label}</button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">{programs.length} programs shown</span>
      <div className={styles.grid}>
        {programs.map(p => (
          <button type="button" key={p.slug} className={styles.program} data-course={p.slug} onClick={() => open(p)}
            aria-haspopup="dialog" aria-label={"View " + p.name + " program"}>
            <Image unoptimized width={150} height={150} src={"/prep/" + p.slug + ".webp"} alt="" />
            <span className={styles.label}>{["", "English test", "Admissions test", "Language"][category(p.slug)]}</span>
            <strong>{p.name}</strong>
            <span className={styles.summary}>{p.summary}</span>
            <span className={styles.view}>View program <ArrowRight size={17} /></span>
          </button>
        ))}
        {(programs.length % 3 !== 0) && (
          <button type="button" className={styles.help} onClick={() => open(null)} aria-haspopup="dialog">
            <Columns2 size={25} /><strong>Which test fits your plans?</strong>
            <span>Compare programs <ArrowRight size={17} /></span>
          </button>
        )}
      </div>
      {programs.length % 3 === 0 && (
        <button type="button" className={styles.compareLink} onClick={() => open(null)} aria-haspopup="dialog">
          <Columns2 size={19} /> Compare programs
        </button>
      )}
      <dialog ref={modal} className={styles.dialog} aria-labelledby="program-title" data-lenis-prevent
        onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}>
        <div className={styles.closeRow}>
          <button type="button" aria-label="Close dialog" onClick={() => modal.current?.close()}><X size={20} /></button>
        </div>
        <div className={styles.details}>
          {selected ? <ProgramInfo program={selected} /> : <ComparePrograms key={filter} programs={programs} />}
        </div>
        <div className={styles.bottom}>
          <Link className={styles.primary} href={selected ? "/book?exam=" + selected.slug : "/book?topic=tests"}>
            {selected ? "Ask about " + selected.name : "Talk to a counsellor"} <ArrowRight size={17} />
          </Link>
        </div>
      </dialog>
    </section>
  );
}
