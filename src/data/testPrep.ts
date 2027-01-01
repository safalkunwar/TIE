/**
 * Test Preparation programs offered by TIE Nepal.
 *
 * Content-only static data + types. Components consume these via props; no
 * business logic lives here. Shapes are designed to be swapped for a future
 * API / CMS response with minimal changes.
 *
 * Educational information re-authored for TIE Nepal. No HTML/CSS/UI copied
 * from any source.
 */

export type TestSection = {
  heading: string;
  body: string;
};

export type TestPrepProgram = {
  slug: string;
  name: string;
  /** Short glyph/emoji kept as data so it stays CMS-driven. */
  glyph: string;
  /** One-line hook. */
  summary: string;
  /** Icon name from the existing Icon set. */
  icon: "cap" | "doc" | "star" | "compass" | "globe" | "check";
  /** Typical format / structure of the exam. */
  format: string;
  /** Usual total test duration. */
  duration: string;
  /** Scoring scale students should know. */
  scoreScale: string;
  /** Who the program is for. */
  whoFor: string;
  /** Preparation focus areas / tips. */
  focus: string[];
  /** Extra detail sections rendered as small cards. */
  sections: TestSection[];
  /** Official provider guidance for the current exam format. */
  sourceLabel: string;
  sourceUrl: string;
};

export const testPrepPrograms: TestPrepProgram[] = [
  {
    slug: "ielts",
    name: "IELTS",
    glyph: "📝",
    summary: "Practise English for university study, from reading charts to speaking in an interview.",
    icon: "cap",
    format: "Listening, reading, writing and a speaking interview.",
    duration: "2 hr 45 min",
    scoreScale: "Bands 0–9",
    whoFor: "Students applying to a degree program that accepts IELTS Academic.",
    focus: [
      "Find key details in timed reading passages",
      "Follow a lecture and pick out the main points",
      "Describe a chart and write a clear essay",
      "Give longer spoken answers with examples",
    ],
    sections: [
      {
        heading: "Choosing the right IELTS test",
        body: "Academic and General Training have different reading and writing tasks. Check which version your university accepts and whether it sets a minimum band for each skill.",
      },
      {
        heading: "TIE coaching",
        body: "Choose small-group or one-to-one classes in Pokhara. Use feedback from mock tests to decide which skill to work on next.",
      },
    ],
    sourceLabel: "IELTS",
    sourceUrl: "https://ielts.org/take-a-test/test-types/ielts-academic-test",
  },
  {
    slug: "pte",
    name: "PTE Academic",
    glyph: "💻",
    summary: "Get comfortable speaking into a microphone and answering timed questions on screen.",
    icon: "doc",
    format: "Three computer-based parts covering speaking and writing, reading, then listening.",
    duration: "About 2 hr",
    scoreScale: "10–90",
    whoFor: "Applicants who prefer a computer-based English test with recorded speaking tasks.",
    focus: [
      "Repeat sentences accurately at a natural pace",
      "Describe an image in your own words",
      "Summarise a group discussion",
      "Respond to a situation within the time limit",
    ],
    sections: [
      {
        heading: "Understanding your scores",
        body: "Pearson reports an overall score and individual scores for each of the four skills. Compare both with your course requirements.",
      },
      {
        heading: "TIE coaching",
        body: "Practise with a headset in the lab, then review your mock test results to identify where you lost time or missed key details.",
      },
    ],
    sourceLabel: "Pearson PTE",
    sourceUrl: "https://www.pearsonpte.com/pte-academic",
  },
  {
    slug: "toefl",
    name: "TOEFL iBT",
    glyph: "🌐",
    summary: "Build the English skills you need for lectures, campus conversations and coursework.",
    icon: "globe",
    format: "Reading and listening adapt to your performance. Writing and speaking follow.",
    duration: "About 2 hr",
    scoreScale: "Bands 1–6",
    whoFor: "Students who need to demonstrate academic English for university admission.",
    focus: [
      "Read notices and academic passages",
      "Take notes during conversations and talks",
      "Write emails and contribute to a class discussion",
      "Repeat sentences and answer interview questions",
    ],
    sections: [
      {
        heading: "Reading a TOEFL score report",
        body: "From 21 January 2026, ETS reports scores in half-band steps from 1 to 6. During the two-year transition, reports also show a comparable overall score out of 120.",
      },
      {
        heading: "TIE coaching",
        body: "Practise timed tasks and review each section of a mock test. Use your results to plan your next speaking and writing drills.",
      },
    ],
    sourceLabel: "ETS TOEFL",
    sourceUrl: "https://www.ets.org/toefl/test-takers/ibt/about/content.html?version=after-jan-2026",
  },
  {
    slug: "sat",
    name: "SAT",
    glyph: "📐",
    summary: "Prepare for the digital reading, writing and maths test for undergraduate admission.",
    icon: "star",
    format: "Reading and Writing, then Math. In each section, your first module sets the difficulty of the second.",
    duration: "2 hr 14 min",
    scoreScale: "400–1600",
    whoFor: "Students applying for a bachelor’s degree at a university that considers SAT scores.",
    focus: [
      "Find evidence for an answer in a short passage",
      "Edit sentences for grammar and clarity",
      "Solve algebra and data analysis problems",
      "Pace yourself across timed digital modules",
    ],
    sections: [
      {
        heading: "Planning your test day",
        body: "Allow 64 minutes for Reading and Writing and 70 minutes for Math. A 10-minute break separates the sections. You can use a calculator throughout Math.",
      },
      {
        heading: "TIE coaching",
        body: "Start with a diagnostic test, then follow a study plan that targets your weaker topics. Track progress with full-length practice tests.",
      },
    ],
    sourceLabel: "College Board",
    sourceUrl: "https://satsuite.collegeboard.org/sat/whats-on-the-test/structure",
  },
  {
    slug: "gre",
    name: "GRE",
    glyph: "🔬",
    summary: "Develop reasoning and essay skills for the GRE General Test.",
    icon: "compass",
    format: "One analytical essay, two verbal sections and two quantitative sections.",
    duration: "1 hr 58 min",
    scoreScale: "Verbal & Quant 130–170 each, Writing 0–6",
    whoFor: "Applicants to master’s, doctoral or business programs that accept the GRE.",
    focus: [
      "Compare quantities and interpret data",
      "Use context to complete sentences",
      "Evaluate an author’s argument",
      "Plan and write an issue essay in 30 minutes",
    ],
    sections: [
      {
        heading: "How the test adapts",
        body: "Your first verbal section affects the difficulty of the second verbal section. The same applies to quantitative reasoning. You can return to questions within the current section.",
      },
      {
        heading: "TIE coaching",
        body: "Work through practice sets by topic, try an adaptive mock test and get feedback on how you support your essay’s main argument.",
      },
    ],
    sourceLabel: "ETS GRE",
    sourceUrl: "https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html",
  },
  {
    slug: "gmat",
    name: "GMAT",
    glyph: "📊",
    summary: "Practise making decisions from numbers, written arguments and complex data.",
    icon: "star",
    format: "Quantitative Reasoning, Verbal Reasoning and Data Insights.",
    duration: "2 hr 15 min",
    scoreScale: "205–805",
    whoFor: "Applicants to MBA and other graduate business programs that accept the GMAT.",
    focus: [
      "Solve arithmetic and algebra problems",
      "Identify assumptions in written arguments",
      "Decide whether you have enough data to answer",
      "Compare information across charts and tables",
    ],
    sections: [
      {
        heading: "Choosing a section order",
        body: "Each section lasts 45 minutes. Try starting with a different section in each mock test to see which order helps you stay focused.",
      },
      {
        heading: "TIE coaching",
        body: "Review your pacing in timed practice sections and work through the reasoning behind missed questions with a coach.",
      },
    ],
    sourceLabel: "GMAT",
    sourceUrl: "https://www.mba.com/exams/gmat-exam/about/exam-structure",
  },
  {
    slug: "japanese-language",
    name: "Japanese Language",
    glyph: "🗾",
    summary: "Learn everyday Japanese for campus life and build towards a JLPT level.",
    icon: "cap",
    format: "Classes cover conversation, reading, writing and listening.",
    duration: "Varies by level",
    scoreScale: "JLPT N5–N1",
    whoFor: "Learners preparing for life in Japan or a Japanese language requirement.",
    focus: [
      "Learn hiragana, katakana and common kanji",
      "Practise conversations for daily life on campus",
      "Read short notices and write messages",
      "Try JLPT reading and listening questions",
    ],
    sections: [
      {
        heading: "Choosing a JLPT level",
        body: "The Japanese-Language Proficiency Test has five levels, from N5 for beginners to N1 for advanced learners. It assesses vocabulary, grammar, reading and listening.",
      },
      {
        heading: "TIE coaching",
        body: "Classes also include speaking and writing practice. Ask which class fits your current Japanese, the level your school requires and your timeline.",
      },
    ],
    sourceLabel: "Japan Foundation",
    sourceUrl: "https://www.jpf.go.jp/e/project/japanese/test/index.html",
  },
];

export function getTestPrep(slug: string): TestPrepProgram | undefined {
  return testPrepPrograms.find((p) => p.slug === slug);
}
