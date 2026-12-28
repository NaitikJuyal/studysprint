// Mock data for the Week 2 skeleton. It is replaced by the Express API
// in Week 4 and by the database in Week 5.
import type {
  Deadline,
  Note,
  StudySession,
  Subject,
  Thread,
  User,
} from "./types";

// A fixed "today" keeps the screens stable while there is no backend.
export const TODAY = "2026-12-28";

export const currentUser: User = {
  id: "u1",
  name: "Aarav Sharma",
  email: "aarav@example.com",
  role: "moderator",
};

export const subjects: Subject[] = [
  { id: "dbms", code: "CS301", name: "Database Management Systems" },
  { id: "os", code: "CS302", name: "Operating Systems" },
  { id: "cn", code: "CS303", name: "Computer Networks" },
  { id: "dm", code: "MA201", name: "Discrete Mathematics" },
];

export const deadlines: Deadline[] = [
  { id: "d1", title: "ER diagram for library system", subjectId: "dbms", dueDate: "2026-12-29", priority: "high", done: false },
  { id: "d2", title: "CPU scheduling worksheet", subjectId: "os", dueDate: "2026-12-31", priority: "medium", done: false },
  { id: "d3", title: "Subnetting practice set", subjectId: "cn", dueDate: "2027-01-02", priority: "medium", done: false },
  { id: "d4", title: "Graph theory problem sheet 3", subjectId: "dm", dueDate: "2027-01-03", priority: "low", done: true },
  { id: "d5", title: "SQL joins lab record", subjectId: "dbms", dueDate: "2027-01-07", priority: "medium", done: false },
  { id: "d6", title: "Mid-term: Operating Systems", subjectId: "os", dueDate: "2027-01-12", priority: "high", done: false },
];

export const studySessions: StudySession[] = [
  { id: "s1", subjectId: "dbms", day: "2026-12-28", start: "18:00", end: "19:30", topic: "Normalisation: 1NF to BCNF" },
  { id: "s2", subjectId: "os", day: "2026-12-28", start: "20:00", end: "21:00", topic: "Round robin and SJF" },
  { id: "s3", subjectId: "cn", day: "2026-12-29", start: "17:30", end: "19:00", topic: "IPv4 subnetting" },
  { id: "s4", subjectId: "dbms", day: "2026-12-30", start: "18:00", end: "19:00", topic: "SQL joins" },
  { id: "s5", subjectId: "dm", day: "2026-12-31", start: "11:00", end: "12:30", topic: "Graph colouring" },
  { id: "s6", subjectId: "os", day: "2027-01-01", start: "16:00", end: "17:30", topic: "Deadlocks and Banker's algorithm" },
  { id: "s7", subjectId: "cn", day: "2027-01-02", start: "10:00", end: "11:30", topic: "TCP vs UDP" },
  { id: "s8", subjectId: "os", day: "2027-01-03", start: "15:00", end: "17:00", topic: "Revision for mid-term" },
];

export const notes: Note[] = [
  {
    id: "normalisation",
    title: "Normalisation and functional dependencies",
    subjectId: "dbms",
    updatedAt: "2026-12-27",
    body:
      "A functional dependency X -> Y means the value of X decides the value of Y. " +
      "1NF needs atomic values. 2NF removes partial dependencies on part of a composite key. " +
      "3NF removes transitive dependencies between non-key attributes. " +
      "BCNF is stricter: for every dependency X -> Y, X must be a super key.",
    flashcards: [
      { id: "f1", front: "What does 1NF require?", back: "Every attribute holds a single, atomic value. No repeating groups." },
      { id: "f2", front: "What does 2NF remove?", back: "Partial dependencies: non-key attributes that depend on only part of a composite key." },
      { id: "f3", front: "What does 3NF remove?", back: "Transitive dependencies: a non-key attribute depending on another non-key attribute." },
      { id: "f4", front: "When is a table in BCNF?", back: "When, for every functional dependency X -> Y, X is a super key." },
    ],
    quiz: [
      { id: "q1", question: "A table with a composite key has a column that depends on only one part of the key. Which normal form does it break?", options: ["1NF", "2NF", "3NF", "BCNF"], answerIndex: 1 },
      { id: "q2", question: "Which statement is true for BCNF?", options: ["Every determinant is a super key", "It allows transitive dependencies", "It only needs atomic values", "It is weaker than 3NF"], answerIndex: 0 },
      { id: "q3", question: "Repeating groups in a row break which normal form?", options: ["3NF", "BCNF", "1NF", "2NF"], answerIndex: 2 },
    ],
  },
  {
    id: "cpu-scheduling",
    title: "CPU scheduling algorithms",
    subjectId: "os",
    updatedAt: "2026-12-26",
    body:
      "FCFS runs processes in arrival order. SJF picks the shortest burst next and gives the lowest average waiting time. " +
      "Round robin gives each process a fixed time quantum. Priority scheduling can starve low-priority processes; ageing fixes this.",
    flashcards: [
      { id: "f1", front: "Which algorithm gives the minimum average waiting time?", back: "Shortest Job First (SJF), when burst times are known." },
      { id: "f2", front: "What is a time quantum?", back: "The fixed slice of CPU time each process gets in round robin." },
      { id: "f3", front: "How does ageing help?", back: "It slowly raises the priority of waiting processes so they do not starve." },
    ],
    quiz: [
      { id: "q1", question: "Which algorithm is preemptive by design?", options: ["FCFS", "Round robin", "Non-preemptive SJF", "None"], answerIndex: 1 },
      { id: "q2", question: "Starvation is most likely in which algorithm?", options: ["FCFS", "Round robin", "Priority scheduling", "All equally"], answerIndex: 2 },
    ],
  },
  {
    id: "subnetting",
    title: "IPv4 addressing and subnetting",
    subjectId: "cn",
    updatedAt: "2026-12-24",
    body:
      "An IPv4 address has 32 bits. The subnet mask splits it into network and host bits. " +
      "A /26 network has 64 addresses and 62 usable hosts. Usable hosts = 2^(host bits) - 2.",
    flashcards: [
      { id: "f1", front: "How many usable hosts in a /26?", back: "62 (64 addresses minus network and broadcast)." },
      { id: "f2", front: "Formula for usable hosts?", back: "2^(host bits) - 2" },
    ],
    quiz: [
      { id: "q1", question: "How many bits are in an IPv4 address?", options: ["16", "32", "64", "128"], answerIndex: 1 },
    ],
  },
];

export const threads: Thread[] = [
  {
    id: "bcnf-vs-3nf",
    title: "Is every BCNF table also in 3NF?",
    subjectId: "dbms",
    author: "Riya Verma",
    createdAt: "2026-12-27",
    body: "Our notes say BCNF is stricter than 3NF. Does that mean a table in BCNF is always in 3NF too, or are there exceptions?",
    answers: [
      { id: "a1", author: "Aarav Sharma", body: "Yes. BCNF adds a stronger condition on top of 3NF, so any BCNF table already meets 3NF. The reverse is not always true.", createdAt: "2026-12-27", accepted: true },
      { id: "a2", author: "Kabir Singh", body: "A quick check: if every determinant is a candidate key, you are in BCNF and therefore in 3NF.", createdAt: "2026-12-28", accepted: false },
    ],
  },
  {
    id: "rr-quantum",
    title: "How do I choose the time quantum in round robin?",
    subjectId: "os",
    author: "Kabir Singh",
    createdAt: "2026-12-26",
    body: "If the quantum is too small there are many context switches, and if it is too large it behaves like FCFS. Is there a rule of thumb?",
    answers: [
      { id: "a1", author: "Meera Nair", body: "A common rule is that about 80% of CPU bursts should be shorter than the quantum.", createdAt: "2026-12-26", accepted: false },
    ],
  },
  {
    id: "subnet-26",
    title: "Why do we subtract 2 when counting usable hosts?",
    subjectId: "cn",
    author: "Ananya Gupta",
    createdAt: "2026-12-25",
    body: "For a /26 I get 64 addresses but the answer key says 62 hosts.",
    answers: [],
  },
];

export const flaggedPosts = [
  { id: "p1", thread: "Is every BCNF table also in 3NF?", reason: "Duplicate of an older question", reportedBy: "Meera Nair" },
  { id: "p2", thread: "Why do we subtract 2 when counting usable hosts?", reason: "Wrong subject tag", reportedBy: "Kabir Singh" },
];

// Small lookups used by the pages.
export function getSubject(id: string): Subject {
  return subjects.find((s) => s.id === id) ?? { id, code: "", name: id };
}

export function getNote(id: string) {
  return notes.find((n) => n.id === id);
}

export function getThread(id: string) {
  return threads.find((t) => t.id === id);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export function daysUntil(iso: string) {
  const ms = new Date(`${iso}T00:00:00`).getTime() - new Date(`${TODAY}T00:00:00`).getTime();
  return Math.round(ms / 86_400_000);
}
