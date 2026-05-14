export interface AcademicCalendarEntry {
  id: string;
  period: string;
  event: string;
  details: string;
}

export const academicCalendar = [
  {
    id: "induction",
    period: "19 Aug 2024 - 28 Aug 2024",
    event: "Induction Program",
    details: "I Year (Autonomous), Academic Calendar A.Y. 2024-2025, First Semester.",
  },
  {
    id: "first-spell-sem1",
    period: "29 Aug 2024 - 04 Nov 2024",
    event: "First Spell of Instructions",
    details: "I Year (Autonomous), First Semester.",
  },
  {
    id: "dussehra-sem1",
    period: "07 Oct 2024 - 11 Oct 2024",
    event: "Dussehra Holidays",
    details: "Shown in the official academic calendar for all listed years.",
  },
  {
    id: "mid1-sem1",
    period: "04 Nov 2024 - 09 Nov 2024",
    event: "First Mid Exams",
    details: "I Year (Autonomous), First Semester.",
  },
  {
    id: "second-spell-sem1",
    period: "11 Nov 2024 - 05 Jan 2025",
    event: "Second Spell of Instructions",
    details: "I Year (Autonomous), First Semester.",
  },
  {
    id: "mid2-sem1",
    period: "07 Jan 2025 - 11 Jan 2025",
    event: "Second Mid Exams",
    details: "I Year (Autonomous), First Semester.",
  },
  {
    id: "prep-sem1",
    period: "17 Jan 2025 - 24 Jan 2025",
    event: "Preparation Holidays and Practical Exams",
    details: "I Year (Autonomous), First Semester.",
  },
  {
    id: "endsem-sem1",
    period: "25 Jan 2025 - 03 Feb 2025",
    event: "End Semester Exams",
    details: "I Year (Autonomous), First Semester.",
  },
  {
    id: "first-spell-sem2",
    period: "18 Feb 2025 - 19 Apr 2025",
    event: "First Spell",
    details: "I Year (Autonomous), Academic Calendar A.Y. 2024-2025, Second Semester.",
  },
  {
    id: "mid1-sem2",
    period: "24 Mar 2025 - 29 Mar 2025",
    event: "First Mid Exam",
    details: "I Year (Autonomous), Second Semester.",
  },
  {
    id: "second-spell-sem2",
    period: "15 Apr 2025 - 21 Jun 2025",
    event: "Second Spell",
    details: "I Year (Autonomous), Second Semester.",
  },
  {
    id: "summer-vacation",
    period: "12 May 2025 - 24 May 2025",
    event: "Summer Vacation",
    details: "I Year (Autonomous), Second Semester.",
  },
  {
    id: "mid2-sem2",
    period: "23 Jun 2025 - 27 Jun 2025",
    event: "Second Mid Exam",
    details: "I Year (Autonomous), Second Semester.",
  },
  {
    id: "prep-sem2",
    period: "28 Jun 2025 - 05 Jul 2025",
    event: "Preparation Holidays and Practical Exams",
    details: "I Year (Autonomous), Second Semester.",
  },
  {
    id: "endsem-sem2",
    period: "07 Jul 2025 - 16 Jul 2025",
    event: "End Semester Exams",
    details: "I Year (Autonomous), Second Semester.",
  },
] satisfies AcademicCalendarEntry[];
