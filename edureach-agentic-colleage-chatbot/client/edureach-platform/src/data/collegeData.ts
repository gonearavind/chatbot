export interface CollegeLink {
  label: string;
  url: string;
}

export interface CollegeData {
  identity: {
    name: string;
    shortName: string;
    established: string;
    tagline: string;
    statusLine: string;
    recognition: string[];
    officialQuotes: { text: string; author: string }[];
  };
  heroBadges: string[];
  links: Record<string, string>;
  contact: {
    email: string;
    phone: string;
    general: string;
    address: string;
  };
  about: {
    summary: string;
    highlights: { value: string; label: string }[];
  };
  overviewCards: { value: string; label: string }[];
  academics: {
    departments: {
      name: string;
      note: string;
      status: string;
      intake?: number;
      since?: string;
    }[];
    regulations: string[];
  };
  admissions: {
    supportHours: string;
    process: string[];
    fees: {
      note: string;
      pageLabel: string;
    };
  };
  placements: {
    yearWiseOffers: {
      academicYear: string;
      offers: string;
      progress: number;
    }[];
    recentRecruiters: string[];
    note: string;
  };
  campus: {
    features: {
      category: string;
      title: string;
      description: string;
    }[];
  };
  leadership: {
    name: string;
    role: string;
    bio: string;
    focus: string;
  }[];
  media: {
    galleryCards: {
      title: string;
      description: string;
      url: string;
    }[];
    videoCards: {
      title: string;
      description: string;
      url: string;
    }[];
  };
}

export const collegeData: CollegeData = {
  identity: {
    name: "Sphoorthy Engineering College",
    shortName: "Sphoorthy",
    established: "Est. 2004",
    tagline: "Official information assistant for academics, admissions, campus life, and placements.",
    statusLine: "Autonomous Institution • NAAC A Grade",
    recognition: [
      "An Autonomous Institution - Accredited by NAAC with “A” Grade",
      "UGC Autonomous",
      "Under JNTU Hyderabad",
    ],
    officialQuotes: [
      {
        text: "‘Sphoorthy’ is the embodiment of inspiration and the fundamental objective of our institution.",
        author: "Official website",
      },
      {
        text: "Our aim is to provide a stimulating atmosphere for young minds to reform and recreate their potentials to break the barrier of success.",
        author: "Official website",
      },
    ],
  },
  heroBadges: [
    "Nadargul, Hyderabad",
    "NAAC A Grade",
    "UGC Autonomous",
    "Admissions open on Sundays",
  ],
  links: {
    website: "https://www.sphoorthyengg.ac.in/",
    brochure: "https://www.sphoorthyengg.ac.in/contact-us//1000",
    coursesOffered: "https://www.sphoorthyengg.ac.in/courses-offered",
    admissions: "https://www.sphoorthyengg.ac.in/admission-procedure",
    eligibility: "https://www.sphoorthyengg.ac.in/eligibility-conditions",
    bCategoryNotice: "https://www.sphoorthyengg.ac.in/announcement/b-category-application-form-for-2025-26",
    academicCalendarPdf: "https://www.sphoorthyengg.ac.in/public/assets/uploads/calendars/10-calendar-1730196807.pdf",
    regulations: "https://www.sphoorthyengg.ac.in/public/assets/uploads/regulations/4-regulation-1739527932.pdf",
    yearWisePlacement: "https://www.sphoorthyengg.ac.in/year-wise-placement",
    placementCirculars: "https://www.sphoorthyengg.ac.in/placement-circulars",
    girlsHostel: "https://www.sphoorthyengg.ac.in/girls-hostel",
    cafeteria: "https://sphoorthyengg.ac.in/college-canteen",
    library: "https://www.sphoorthyengg.ac.in/library-and-information-center",
    academicCouncil: "https://www.sphoorthyengg.ac.in/academic-council",
    launchSite: "https://launch.sphoorthyengg.ac.in/",
    examFees: "https://www.sphoorthyengg.ac.in/examination-registration-fee-payment",
  },
  contact: {
    email: "admissions@sphoorthyengg.ac.in",
    phone: "+91 9392 11 9392",
    general: "+91 99 666 31091",
    address: "Sphoorthy Engineering College, Nadargul Village, Saroornagar Mandal, Hyderabad, Telangana - 501510, India",
  },
  about: {
    summary:
      "Sphoorthy Engineering College is located at Nadargul Village, Saroornagar Mandal, Hyderabad. The official website presents it as an autonomous institution accredited by NAAC with “A” Grade, with academic and admissions information published through official pages and documents.",
    highlights: [
      { value: "2004", label: "Institution established" },
      { value: "25 Acre", label: "Campus welcome note on official site" },
      { value: "46,000+", label: "Library volumes listed on official library page" },
      { value: "5000+", label: "E-journals access listed in digital library details" },
    ],
  },
  overviewCards: [
    { value: "Autonomous", label: "Institution status" },
    { value: "A Grade", label: "NAAC accreditation" },
    { value: "600+", label: "2022-23 offers till date, still counting" },
    { value: "Sun 9 AM - 5 PM", label: "Admissions support timing" },
  ],
  academics: {
    departments: [
      { name: "Computer Science and Engineering", note: "Listed under Departments on the official website.", status: "Department" },
      { name: "CSE - Artificial Intelligence and Machine Learning", note: "Listed under Departments on the official website.", status: "Department" },
      { name: "CSE - Cyber Security", note: "Listed under Departments on the official website.", status: "Department" },
      { name: "CSE - Data Science", note: "Department page says B.Tech in Data Science started in 2020.", status: "Department", intake: 180, since: "2020" },
      { name: "Freshman Engineering", note: "HOD page says the department was established in 2004 and now has intake of 600 students.", status: "Department", intake: 600, since: "2004" },
      { name: "School of Computing", note: "Visible in the official site menu under Departments.", status: "School" },
    ],
    regulations: [
      "SR24 B.Tech academic regulations are in effect from the academic year 2024-25.",
      "Admission to the undergraduate program is through TG EAPCET merit rank or any other order of merit approved by the University, subject to reservations prescribed by the government.",
      "Medium of instruction for the entire undergraduate program is English only.",
      "The B.Tech program is 4 academic years (8 semesters) with a maximum completion period of 8 academic years (16 semesters).",
      "Each student shall secure 160 credits with CGPA ≥ 5 for award of the B.Tech degree.",
    ],
  },
  admissions: {
    supportHours: "College remains open on Sundays also from 9:00 AM to 5:00 PM for Admissions.",
    process: [
      "Admission to the undergraduate program is based on the merit rank obtained in the entrance test conducted by the Telangana State Government (TG EAPCET) or the University, or any other order of merit approved by the University.",
      "The medium of instruction for the entire undergraduate program in Engineering & Technology is English only.",
      "A B-Category Application form for 2025-26 is published on the official announcements page for B.Tech I year admissions.",
      "Official regulations say the program follows a 4-year, 8-semester structure under CBCS.",
      "Students must complete 160 credits for award of the B.Tech degree as per SR24 regulations.",
    ],
    fees: {
      note: "Admission tuition fee details were not publicly listed on the official pages referenced. The official site does publish an Exam Registration & Fee Payment page.",
      pageLabel: "Exam Registration & Fee Payment",
    },
  },
  placements: {
    yearWiseOffers: [
      { academicYear: "2022 - 2023", offers: "600+ offers till date, still counting", progress: 100 },
      { academicYear: "2021 - 2022", offers: "754", progress: 92 },
      { academicYear: "2020 - 2021", offers: "235", progress: 45 },
      { academicYear: "2019 - 2020", offers: "480", progress: 72 },
    ],
    recentRecruiters: [
      "KPR Techno Software Solutions",
      "Humming Bird Technologies",
      "24/7",
      "Sutherland",
      "LYROS",
      "EDU CASE",
      "T-HOME",
      "Tech Mahindra",
      "Sun Axis Systems",
      "iCube Solutions",
      "Cogninode",
      "Omega Health Care",
      "Grab",
      "Knowvation Learnings",
      "Cogent",
      "Savantis",
      "Smarted",
      "Writer Information Business Solutions",
    ],
    note:
      "The official year-wise placement page publishes total offers by academic year. The placement circulars page also lists named on-campus drives and training events. Exact highest-package and average-package figures were not publicly available on the pages referenced.",
  },
  campus: {
    features: [
      {
        category: "Hostel",
        title: "Girls Hostel",
        description:
          "The official girls hostel page says Sphoorthy Engineering College has hostel facility exclusively for girls within the campus with a safe and congenial atmosphere, full-time resident warden, gymnasium, yoga studio, indoor and outdoor games, female faculty supervision, and a ragging-free environment.",
      },
      {
        category: "Library",
        title: "Library & Information Center",
        description:
          "The official library page says the library covers 16,000 sq. ft over three floors and holds more than 46,000 volumes, with 30 computer systems in the digital library and access to more than 5000 e-journals through INDEST, DELNET, NDL and NPTEL lectures.",
      },
      {
        category: "Cafeteria",
        title: "College Cafeteria",
        description:
          "The official cafeteria page says there is a cafeteria in the campus and a separate canteen facility for girls’ hostel, with spacious seating and emphasis on cleanliness, hygiene, and nutritious food.",
      },
      {
        category: "Campus",
        title: "25 Acre Campus",
        description:
          "The official site describes SPHN as a 25 Acre campus and says it is an abode of learning and bonding with useful amenities that reduce the need to step outside the premises.",
      },
      {
        category: "Clubs",
        title: "Student Clubs",
        description:
          "The official site lists active student clubs including AI Fusion Club, Coders Club - Code Architects, Creators Club, Cultural Club - Prathiba Yogyata, Multimedia Club - Trinetra, NSS Club - DEVNA, SPHN Radio Club and Sports Club - Sankalp.",
      },
      {
        category: "Innovation",
        title: "AICTE Idea Lab",
        description:
          "The AICTE Idea Lab page says AICTE New Delhi sanctioned Idea Lab to Sphoorthy Engineering College to encourage creative work, problem solving, and collaboration.",
      },
    ],
  },
  leadership: [
    {
      name: "Dr. V. S. Giridhar Akula",
      role: "Principal",
      bio: "Listed on the official Academic Council page as Principal and Chairman of the Academic Council.",
      focus: "Academic leadership",
    },
    {
      name: "Dr. M. V. S. Ram Prasad",
      role: "Director",
      bio: "Listed on the official Academic Council page as Director and Member Secretary.",
      focus: "Institutional leadership",
    },
    {
      name: "Dr. P. Gayatri Pavani",
      role: "HOD, Freshman Engineering",
      bio: "Official HOD message page says Freshman Engineering was established in 2004 and now has intake of 600 students.",
      focus: "First-year engineering foundation",
    },
    {
      name: "Sri. S. Jagan Mohan Reddy",
      role: "Secretary / Correspondent",
      bio: "Listed on the Thoma Educational Society page in the Governing Body section as Secretary/ Correspondent.",
      focus: "Management",
    },
  ],
  media: {
    galleryCards: [
      {
        title: "Girls Hostel",
        description: "Open the official girls hostel page for campus accommodation details and gallery.",
        url: "https://www.sphoorthyengg.ac.in/girls-hostel",
      },
      {
        title: "College Cafeteria",
        description: "Open the official cafeteria page for campus dining details and gallery.",
        url: "https://sphoorthyengg.ac.in/college-canteen",
      },
      {
        title: "Library & Information Center",
        description: "Open the official library page for academic facilities and digital resources details.",
        url: "https://www.sphoorthyengg.ac.in/library-and-information-center",
      },
      {
        title: "Placement Circulars",
        description: "Open the official placement circulars page for recent drives and placement activities.",
        url: "https://www.sphoorthyengg.ac.in/placement-circulars",
      },
      {
        title: "Academic Council",
        description: "Open the official academic council page for academic administration information.",
        url: "https://www.sphoorthyengg.ac.in/academic-council",
      },
      {
        title: "B-Category Admission Notice",
        description: "Open the official 2025-26 B-Category application notice.",
        url: "https://www.sphoorthyengg.ac.in/announcement/b-category-application-form-for-2025-26",
      },
    ],
    videoCards: [
      {
        title: "Official Website Launch",
        description: "Official launch page published under the Sphoorthy domain.",
        url: "https://launch.sphoorthyengg.ac.in/",
      },
      {
        title: "SPHN in Media / Official Website",
        description: "Use the official website to access current social and media links published by the college.",
        url: "https://www.sphoorthyengg.ac.in/",
      },
    ],
  },
};
