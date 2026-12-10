import type { Profile } from "@/types/portfolio";

export const PDF_PATH = "/TRINH-THIEN-HUU-Portfolio.pdf";

// Everything here comes from the applicant's CV and application details. Edit, don't embellish.
export const profile: Profile = {
  name: "Trinh Thien Huu",
  nativeName: "Trịnh Thiên Hựu",
  dateOfBirth: "26 May 2003",
  location: "From Vietnam · Living in Taiwan",
  email: "trinhthienhuu2605@gmail.com",
  phone: "0987136575",
  application: {
    university: "National Taichung University of Science and Technology (NTCUST)",
    department: "Department of Commercial Design",
    program: "Four-Year Bachelor's Degree (Four-Year Technical Education)",
  },
  // **text** is rendered bold (see About.tsx).
  intro: [
    "My name is **Trinh Thien Huu**. I am from **Vietnam** and currently living in **Taiwan**.",
    "I graduated from a college program in **Network Administration**, and I have **worked both in Vietnam and in Taiwan**. These experiences taught me to be **independent, disciplined and adaptable**. I hope to **continue my studies in Taiwan** and build a **career in commercial design**.",
    "My interest in design comes from **retail merchandising**: arranging products and displays in real stores, I saw how **display, layout and colour decide what customers notice first**. That is what made me want to study **commercial design** properly.",
  ],
  certificates: [
    {
      title: "Test of Chinese as a Foreign Language (TOCFL) — Level 2",
      issuer: "Ministry of Education, Republic of China (Taiwan)",
      date: "Nov 2026",
      text: "Listening and Reading Comprehension · Reg. No. TLR11558553",
      image: "/images/certificate-tocfl.jpg",
      pdf: "/certificate.pdf",
    },
  ],
  interests: [
    "Visual communication",
    "Graphic design",
    "Advertising & promotional design",
    "Branding",
    "Typography & layout",
    "Retail & in-store visual display",
  ],
  philosophy:
    "Good commercial design is clear before it is clever: one message, understood in a second, remembered long after.",
  experience: [
    {
      period: "Sep 2023 – Mar 2024 · 6 months",
      role: "Merchandising Staff",
      company: "Heineken Beer",
      place: "Binh Tan District, Ho Chi Minh City",
      points: [
        "Highly rated by supervisors, with a monthly reject rate consistently below 10%.",
        "Worked productively with solid market knowledge, responsible for weekly reports on 86 grocery stores and beer restaurants.",
        "Friendly with store owners and customers, maintaining a high level of customer satisfaction.",
      ],
      relevance:
        "Arranging products and point-of-sale materials in real stores taught me how display, placement and branding influence what customers notice and choose.",
    },
    {
      period: "Internship · 1 month",
      role: "Intern",
      company: "Auphan Company",
      place: "Ho Chi Minh City",
      points: [
        "Installed and set up POS equipment for restaurants and eateries, working with the installation team.",
        "Completed assigned tasks, including planning the layout of tables and seating inside stores.",
        "Researched POS equipment models available on the market.",
      ],
      relevance: "Planning store layouts showed me how space and customer flow are part of a business’s visual experience.",
    },
  ],
  education: [
    {
      period: "Diploma",
      title: "Information Technology — Network Administration",
      place: "Ho Chi Minh City College of Economics and Technology",
      text: "Graduated with a ‘Good’ classification, plus a soft-skills certificate.",
    },
  ],
};
