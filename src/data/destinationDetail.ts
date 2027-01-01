import { destinations } from "./destinations";

export type DestinationDetail = {
  tagline: string;
  overview: string;
  whyStudy: string;
  educationSystem: string;
  topUniversities: { name: string; note?: string }[];
  scholarships: string;
  tuitionFees: string;
  livingCosts: string;
  accommodation: string;
  studentLife: string;
  climate: string;
  workWhileStudying: string;
  visaProcess: string;
  prOpportunities: string;
  popularCourses: string[];
  admissionRequirements: string[];
  requiredDocuments: string[];
  englishRequirements: string;
  applicationTimeline: { step: string; detail: string }[];
  intakes: string;
  faqs: { question: string; answer: string }[];
  currency: string;
  language: string;
  authority: string;
  officialGuide: string;
};

type CountryNotes = Omit<DestinationDetail, "topUniversities" | "tuitionFees" | "livingCosts" |
  "requiredDocuments" | "admissionRequirements" | "applicationTimeline" | "intakes">;

function guide(slug: string, notes: CountryNotes): DestinationDetail {
  const example = destinations.find(item => item.slug === slug);
  return {
    ...notes,
    topUniversities: example?.topUniversities.map(name => ({ name })) ?? [],
    intakes: example?.intake ?? "",
    tuitionFees: `Check the international fee schedule in ${notes.currency} for your course and intake. Find out whether the price covers one semester, a year or the full degree. Ask about deposits, lab fees and refund terms before you pay.`,
    livingCosts: "Price a room within commuting distance of campus. Add food, transport, insurance and utilities, then set aside a separate amount for flights, a rental deposit and your first few weeks.",
    admissionRequirements: [
      "Check how the university assesses your Nepali qualifications and grades.",
      "Match your previous subjects to the course prerequisites.",
      "Check whether you need a portfolio, an entrance test or a research supervisor.",
    ],
    requiredDocuments: [
      "Academic transcripts and certificates, with translations if requested",
      "A valid passport and any language evidence the course accepts",
      "A personal statement, references or research proposal where required",
    ],
    applicationTimeline: [
      { step: "Shortlist courses", detail: "Compare modules, total costs, funding deadlines and start dates." },
      { step: "Apply for admission and funding", detail: "Check whether the university requires a separate scholarship application." },
      { step: "Review your offer", detail: "Check each condition and payment deadline before accepting." },
      { step: "Plan your arrival", detail: "Follow the official immigration checklist and confirm housing and orientation dates." },
    ],
  };
}

export const destinationDetails: Record<string, DestinationDetail> = {
  australia: guide("australia", {
    tagline: "Compare city and regional campuses for courses in engineering, health, business and environmental science.",
    overview: "Start with the campus where your course runs. Two offers from the same university can mean different commutes, living costs and placement locations.",
    whyStudy: "For a practical degree, compare time in labs, fieldwork and supervised placements. Ask the faculty which costs students cover themselves.",
    educationSystem: "Compare undergraduate degrees, postgraduate coursework and research degrees. For a research course, check whether you need to contact a supervisor before applying.",
    popularCourses: ["Engineering and construction", "Computing and data science", "Nursing and health sciences", "Environmental science"],
    currency: "AUD",
    language: "English",
    scholarships: "Look for faculty merit awards and research funding. Check whether an award covers every year of the degree and what grades you need to keep it.",
    accommodation: "Compare residential colleges, student apartments and shared rentals. Ask whether the rent includes meals and utilities.",
    studentLife: "Check the timetable for orientation, student societies and sport. On a multi-campus course, plan how to travel between classes.",
    climate: "Pack for your city. A winter semester in Melbourne calls for different clothing from a semester in tropical northern Australia.",
    englishRequirements: "Check the course’s overall and individual test scores, particularly for professional placements in health or teaching.",
    workWhileStudying: "Check the work conditions on your student visa before accepting shifts during teaching periods or breaks.",
    visaProcess: "Ask your provider when it will issue your Confirmation of Enrolment. Use the official student visa guide to check health cover, financial evidence and other documents.",
    prOpportunities: "Check the current Temporary Graduate visa criteria for your qualification and circumstances before planning a stay after graduation.",
    authority: "Study Australia",
    officialGuide: "https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/student-visa-subclass-500",
    faqs: [
      { question: "Can I work while studying in Australia?", answer: "Read the work conditions on your visa. Check when you may start work and how course dates and scheduled breaks affect your hours." },
      { question: "How long can I stay after graduation?", answer: "Start with your visa expiry date. If you want to stay longer, check whether you qualify for another visa and when you need to apply." },
    ],
  }),
  canada: guide("canada", {
    tagline: "Explore Canadian universities and colleges, from co-op programs to research degrees taught in English or French.",
    overview: "Compare the program, campus and province together. A co-op term, a research placement and a classroom project each offer a different way to build experience.",
    whyStudy: "Ask how the department supports co-op students and whether you need to compete for placements. Check if work terms extend the length of the degree.",
    educationSystem: "Compare the credential awarded by each college or university. For a master’s, look at the differences between a thesis, a project and a course-based degree.",
    popularCourses: ["Computer science and AI", "Civil and software engineering", "Business analytics", "Environmental studies"],
    currency: "CAD",
    language: "English or French",
    scholarships: "Check entrance awards and departmental funding. For a research offer, ask how much remains for living costs after international tuition and fees.",
    accommodation: "Check residence application deadlines and the cost of summer housing. Ask what utilities are included in a private lease.",
    studentLife: "Look for a campus transit pass, international student advisers and clubs related to your course.",
    climate: "Ask local students about winter gear and heating costs. Conditions vary considerably between coastal and inland campuses.",
    englishRequirements: "Confirm the teaching language of your course and any placement. Ask which English or French certificates and exemptions the department accepts.",
    workWhileStudying: "Confirm the conditions on your study permit. Check on-campus, off-campus and placement rules separately.",
    visaProcess: "Check your school on the official list of designated learning institutions and review the study permit checklist for your province and level of study.",
    prOpportunities: "Check the eligibility of your specific program for a post-graduation work permit before accepting an offer.",
    authority: "Immigration, Refugees and Citizenship Canada",
    officialGuide: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html",
    faqs: [
      { question: "Does a Canadian degree guarantee permanent residence?", answer: "No. Check the separate immigration requirements for any pathway you are considering, including the rules in the province where you plan to live." },
      { question: "Can my family join me?", answer: "Check the current rules for each family member with the Canadian immigration authorities. A spouse’s ability to work needs a separate eligibility check." },
    ],
  }),
  uk: guide("uk", {
    tagline: "Explore UK universities, specialist degrees and intensive master’s courses across England, Scotland, Wales and Northern Ireland.",
    overview: "Read the module list for each course. A degree with the same title can focus on research at one university and an industry project at another.",
    whyStudy: "Compare shorter taught courses with programs that include a placement year. Ask how the schedule affects your dissertation and accommodation needs.",
    educationSystem: "Check whether your application goes through UCAS or directly to the institution. For postgraduate study, compare taught and research pathways.",
    popularCourses: ["Business and management", "Finance and economics", "Data science and AI", "Law and design"],
    currency: "GBP",
    language: "English",
    scholarships: "Check university awards for applicants from Nepal. Record the eligibility rules and whether you need a course offer before the funding deadline.",
    accommodation: "Compare university halls and shared rentals. For a master’s course, check whether the contract includes the summer dissertation period.",
    studentLife: "Look at the students’ union calendar, careers workshops and train or bus routes between your accommodation and campus.",
    climate: "Plan for rain, cooler winters and shorter daylight hours. Ask whether heating is included in your rent.",
    englishRequirements: "Check your course’s accepted language evidence and ask the university how it handles any separate visa requirements.",
    workWhileStudying: "Check the restrictions on the kind of work and hours your visa allows. Ask your university which dates count as term time for your course.",
    visaProcess: "Ask your university about its Confirmation of Acceptance for Studies. Use GOV.UK to check the documents, funds and timing for your application.",
    prOpportunities: "Check the Graduate visa rules for the date you expect to apply. Duration and eligibility can depend on the application date and qualification.",
    authority: "GOV.UK",
    officialGuide: "https://www.gov.uk/student-visa",
    faqs: [
      { question: "How long is a UK master’s degree?", answer: "Many full-time taught courses run for one year. Check the actual end date and whether your course includes a placement or extended research period." },
      { question: "Can I stay and work after my degree?", answer: "Check the Graduate visa criteria on GOV.UK and ask your university when it will report course completion. Review your options before your current permission expires." },
    ],
  }),
  usa: guide("usa", {
    tagline: "Compare American colleges and research universities by major, campus setting and financial aid.",
    overview: "Think about the class size and setting you prefer. A small residential college and a large research university may offer very different experiences in the same subject.",
    whyStudy: "Review the electives, undergraduate research options and labs in your department. Ask when you choose a major and how easily you can change it.",
    educationSystem: "Check the credits required for the degree, general education courses and any transfer rules. Graduate applicants should also check department requirements.",
    popularCourses: ["Computer science and engineering", "Business administration", "Biological sciences", "Economics and psychology"],
    currency: "USD",
    language: "English",
    scholarships: "Compare the full cost of attendance with your written financial aid offer. Ask whether a graduate assistantship includes tuition, health insurance and summer support.",
    accommodation: "Find out whether first-year students must live on campus. Check meal plans and residence access during holidays.",
    studentLife: "Compare student organisations, sports facilities and campus transport. Ask how students get to shops and appointments without a car.",
    climate: "Check local winter temperatures and summer heat before budgeting for clothing, heating and cooling.",
    englishRequirements: "Review English proficiency requirements separately from any SAT, ACT, GRE or GMAT policy for the program.",
    workWhileStudying: "Ask the school’s international student adviser about employment authorisation before starting a job or internship.",
    visaProcess: "For an F-1 application, ask the school about Form I-20. Check the State Department instructions for fees, supporting documents and interview arrangements.",
    prOpportunities: "Ask the designated school official about practical training eligibility and application deadlines well before completing your degree.",
    authority: "U.S. Department of State",
    officialGuide: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html",
    faqs: [
      { question: "How can I compare the cost of US colleges?", answer: "Request an annual cost of attendance estimate. Subtract confirmed grants and scholarships, then compare what remains for tuition, housing, insurance and travel." },
      { question: "Can international students work in the US?", answer: "Ask the designated school official what your student status allows. Check the rules for campus jobs, internships and practical training separately." },
    ],
  }),
  japan: guide("japan", {
    tagline: "Compare Japanese and English study options in technology, design, business and culture.",
    overview: "Start with the language of instruction. Check which lectures, exams and practical modules are available in your preferred language.",
    whyStudy: "For a research degree, compare faculty labs and recent projects. Ask whether to contact a potential supervisor before applying.",
    educationSystem: "Check which entrance assessments the university uses for international applicants and when the department accepts applications.",
    popularCourses: ["Engineering and robotics", "Computing and AI", "Japanese language and culture", "Architecture and design"],
    currency: "JPY",
    language: "Japanese or English",
    scholarships: "Compare university tuition reductions with MEXT and JASSO funding. Check the route and deadline for applicants from Nepal.",
    accommodation: "Ask about dormitory availability, move-in fees and guarantor requirements for a private rental.",
    studentLife: "Try a university club or language exchange. Compare local train routes and student commuter passes.",
    climate: "Check the region’s summer humidity and winter temperatures. A campus in northern Japan can require a substantial winter clothing budget.",
    englishRequirements: "Confirm which English or Japanese tests the course accepts and whether you need an entrance exam or interview.",
    workWhileStudying: "Check what permission you need for part-time work and whether your proposed job and hours are allowed.",
    visaProcess: "Ask your school how to arrange a Certificate of Eligibility and check the student visa instructions for your place of application.",
    prOpportunities: "Before graduation, ask the international office about the residence status you would need to look for work or accept a job.",
    authority: "Study in Japan",
    officialGuide: "https://www.studyinjapan.go.jp/en/planning/immigration-procedures/",
    faqs: [
      { question: "Do I need to know Japanese?", answer: "Check the language requirements of your specific degree. Even for an English-taught program, Japanese can help with renting a room, shopping and meeting classmates." },
      { question: "What should I budget for before arrival?", answer: "Ask about the admission fee, first tuition payment, housing deposits and any equipment you need for your course." },
    ],
  }),
  "new-zealand": guide("new-zealand", {
    tagline: "Explore New Zealand campuses offering fieldwork, applied projects and research in subjects from agriculture to computing.",
    overview: "Compare where your classes, field trips and placements take place. Travel between locations can affect both your timetable and your budget.",
    whyStudy: "If your course involves fieldwork, ask about the research sites, seasonal schedule and equipment students need.",
    educationSystem: "Compare the coursework and research components of each degree. Check whether your prior subjects qualify you for direct entry.",
    popularCourses: ["Agriculture and veterinary science", "Environmental and marine studies", "Computer science", "Tourism and business"],
    currency: "NZD",
    language: "English",
    scholarships: "Check international student awards for your campus, intake and degree level. Confirm whether funding continues beyond the first year.",
    accommodation: "Compare halls of residence with homestays and shared flats. Check whether a weekly rent quote includes heating and internet.",
    studentLife: "Look up student associations, outdoor clubs and transport to any off-campus placements.",
    climate: "Pack layers for changeable weather. Check the local forecast for the month you arrive, particularly for a July start.",
    englishRequirements: "Check language requirements for the degree and any professional placements, especially in health or teaching.",
    workWhileStudying: "Read your own visa conditions and check Immigration New Zealand’s guidance before accepting extra hours or a placement.",
    visaProcess: "Choose the student visa that fits your course. Check the offer of place, funding and insurance evidence required for that visa.",
    prOpportunities: "Review the Post Study Work Visa criteria for the qualification and study duration you are considering.",
    authority: "Immigration New Zealand",
    officialGuide: "https://www.immigration.govt.nz/study/",
    faqs: [
      { question: "Can I work in New Zealand after studying?", answer: "Check your qualification and course duration against the official Post Study Work Visa criteria. Confirm eligibility before accepting an offer." },
      { question: "How do I prepare for life on campus?", answer: "Ask the international office about orientation, student support and after-hours contacts. Arrange transport to your accommodation before departure." },
    ],
  }),
  ireland: guide("ireland", {
    tagline: "Explore Irish degree programs in computing, pharmaceuticals, engineering and business in Dublin and beyond.",
    overview: "Compare your options in Dublin, Galway, Cork and Limerick. Check which campus hosts your department and where students usually live.",
    whyStudy: "Compare industry projects, laboratory work and dissertation options. Ask which placements are available to international applicants.",
    educationSystem: "Check the qualification level, full-time course duration and the application route listed by your institution.",
    popularCourses: ["Computer science and software", "Pharmaceutical science", "Engineering", "Business and finance"],
    currency: "EUR",
    language: "English",
    scholarships: "Compare institutional scholarships and research funding. Check whether an award covers tuition, living expenses or both.",
    accommodation: "Ask about residence deadlines as soon as you shortlist a campus. Check private listings with the accommodation office before paying a deposit.",
    studentLife: "Check the student society calendar, local sports clubs and campus transport links before choosing where to live.",
    climate: "Bring waterproof layers and check the cost of heating over winter.",
    englishRequirements: "Check both the course’s language requirements and the evidence needed for a study visa.",
    workWhileStudying: "Check the work conditions attached to your specific immigration permission before planning a part-time job.",
    visaProcess: "For a long-term study visa, follow the Irish immigration checklist for acceptance, course fees, finances and academic history.",
    prOpportunities: "Ask your institution about the current Third Level Graduate Programme and whether your award is eligible.",
    authority: "Irish Immigration Service Delivery",
    officialGuide: "https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-visa-options/how-to-apply-for-long-term-study-visa/",
    faqs: [
      { question: "When should I look for accommodation?", answer: "Check the housing application window alongside the course deadline. Ask about waiting lists and cancellation terms before accepting a room." },
      { question: "Where do I apply for a course?", answer: "Follow the instructions for international applicants on your course page. The application route may vary by qualification and institution." },
    ],
  }),
  denmark: guide("denmark", {
    tagline: "Explore project-based courses in engineering, design, renewable energy and life sciences in Denmark.",
    overview: "Read the program’s module list and assessment methods. Compare the time spent in lectures, team projects and independent study.",
    whyStudy: "Ask how students work with companies and research groups. Look for project examples in the field you hope to enter.",
    educationSystem: "Check the qualification and approval status of the program, the language of each module and the required prior subject credits.",
    popularCourses: ["Engineering and technology", "Design and architecture", "Life sciences", "Renewable energy"],
    currency: "DKK",
    language: "Danish or English",
    scholarships: "Ask the university about fee waivers for international applicants and whether you need a separate application for living support.",
    accommodation: "Check waiting lists for student housing and how much rent is due in advance. Compare nearby towns using the actual campus commute.",
    studentLife: "Look for study groups and student associations. Compare cycling routes with the cost of a public transport pass.",
    climate: "Plan for wind, rain and shorter winter days. Check heating costs if you choose a private flat.",
    englishRequirements: "Check that the full degree is taught in your preferred language and ask how the university assesses language qualifications from Nepal.",
    workWhileStudying: "Check your permit conditions and your program’s approval status before accepting work. Conditions may vary by application date.",
    visaProcess: "Review the Danish residence permit requirements for your course and confirm which part of the application the institution completes.",
    prOpportunities: "Check the job-seeking rules for your qualification, the program’s approval status and the date you applied for your residence permit.",
    authority: "New to Denmark",
    officialGuide: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education",
    faqs: [
      { question: "Do I need to pay tuition in Denmark?", answer: "Ask the university to confirm your fee status and quote tuition for your degree. Check scholarship decisions separately before budgeting." },
      { question: "Can I work after graduating in Denmark?", answer: "Check the official job-seeking and work permit guidance. Ask what your specific permission allows before accepting a job." },
    ],
  }),
};

export function getDestinationDetail(slug: string): DestinationDetail | undefined {
  return Object.prototype.hasOwnProperty.call(destinationDetails, slug) ? destinationDetails[slug] : undefined;
}

// Current CMS text takes precedence over the original demonstration copy.
export function getDestinationTagline(slug: string, tagline: string) {
  const example = destinations.find(item => item.slug === slug);
  return tagline && tagline !== example?.tagline ? tagline : getDestinationDetail(slug)?.tagline ?? tagline;
}
