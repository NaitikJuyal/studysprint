// Shared data shapes. These mirror the tables planned for Week 5
// (users, subjects, deadlines, study_sessions, notes, flashcards,
// quiz_questions, threads, answers).

export type Role = "student" | "moderator";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Subject = {
  id: string;
  code: string;
  name: string;
};

export type Priority = "low" | "medium" | "high";

export type Deadline = {
  id: string;
  title: string;
  subjectId: string;
  dueDate: string; // ISO date, e.g. "2026-12-30"
  priority: Priority;
  done: boolean;
};

export type StudySession = {
  id: string;
  subjectId: string;
  day: string; // ISO date
  start: string; // "18:00"
  end: string; // "19:30"
  topic: string;
};

export type Flashcard = {
  id: string;
  front: string;
  back: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
};

export type Note = {
  id: string;
  title: string;
  subjectId: string;
  updatedAt: string;
  body: string;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
};

export type Answer = {
  id: string;
  author: string;
  body: string;
  createdAt: string;
  accepted: boolean;
};

export type Thread = {
  id: string;
  title: string;
  subjectId: string;
  author: string;
  createdAt: string;
  body: string;
  answers: Answer[];
};
