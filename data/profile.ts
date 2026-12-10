import type { Profile } from "@/types/portfolio";

export const PDF_PATH = "/TRINH-THIEN-HUU-Portfolio.pdf";

// Everything here comes from the applicant's CV and application details. Edit, don't embellish.
export const profile: Profile = {
  name: "Trinh Thien Huu",
  nativeName: "Trịnh Thiên Hựu",
  dateOfBirth: "26 May 2003",
  location: "Ho Chi Minh City, Vietnam",
  email: "trinhthienhuu2605@gmail.com",
  phone: "+84 703 103 126",
  application: {
    university: "National Taichung University of Science and Technology (NTCUST)",
    department: "Department of Commercial Design",
    program: "Four-Year Bachelor's Degree (Four-Year Technical Education)",
  },
  intro: [
    "I am Trinh Thien Huu, an applicant from Ho Chi Minh City, Vietnam, with a strong interest in visual communication, graphic design and the way design helps businesses speak to people.",
    "My path into design did not begin in a studio. I studied Information Technology and worked in retail merchandising and on-site store installations. Day after day I saw how display, layout and colour decide what customers notice first — and that is what made me want to study commercial design properly.",
    "At NTCUST I hope to build a solid foundation in typography, layout, branding and advertising design, and learn to turn a commercial message into visuals that are clear, memorable and effective.",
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
