export type Rect = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };

export type Building = {
  id: string;
  name: string;
  icon: string;
  blurb: string;
  eyebrow: string;
  title: string;
  lead: string;
  items: { heading: string; text: string; href?: string; tags?: string[] }[];
  /** Solid area on the 960x540 map. */
  rect: Rect;
  /** Where the character stands to enter. */
  door: Point;
  /** For the bottom row: the x of the lane that leads from the road down to the door. */
  lane?: number;
};

export const BUILDINGS: Building[] = [
  {
    id: "home",
    name: "Home",
    icon: "🏠",
    blurb: "About me",
    eyebrow: "ABOUT",
    title: "Hi, I'm Abhishek.",
    lead: "A developer from Kerala with a strong foundation in programming, web development and database management, now studying for my MCA.",
    items: [
      {
        heading: "Right now",
        text: "Studying for my MCA at Rajagiri College of Social Sciences, after finishing my BCA under Kerala University in 2026.",
      },
      {
        heading: "What I've done",
        text: "Independently built and shipped two full end-to-end applications: an online supermarket and a doctor's prescription translator.",
      },
      {
        heading: "Looking for",
        text: "An entry-level developer or internship role where I can apply these skills to real-world projects.",
      },
    ],
    rect: { x: 94, y: 35, w: 154, h: 112 },
    door: { x: 171, y: 160 },
  },
  {
    id: "workshop",
    name: "Workshop",
    icon: "🛠️",
    blurb: "Projects",
    eyebrow: "PROJECTS",
    title: "Things I've built.",
    lead: "Two personal projects I took from idea to working software.",
    items: [
      {
        heading: "Online Supermarket",
        text: "A digital storefront where customers browse and buy groceries and daily essentials online. I designed the front end with HTML and CSS and wrote the server-side logic in PHP for product listings and orders.",
        tags: ["PHP", "HTML", "CSS"],
      },
      {
        heading: "Doctor's Prescription Translator",
        text: "A tool that turns handwritten doctor's prescriptions into readable text with Optical Character Recognition, using image processing and text extraction on scanned or photographed prescriptions.",
        tags: ["Python", "OCR"],
      },
    ],
    rect: { x: 367, y: 35, w: 170, h: 111 },
    door: { x: 455, y: 159 },
  },
  {
    id: "arcade",
    name: "Arcade",
    icon: "🕹️",
    blurb: "How to play",
    eyebrow: "ARCADE",
    title: "This portfolio is a game.",
    lead: "Walk around the village, step into buildings and level up as you explore.",
    items: [
      {
        heading: "Move",
        text: "WASD or the arrow keys, or click anywhere on the map to walk there.",
      },
      { heading: "Enter", text: "Stand by a building and press E, or click the building itself." },
      {
        heading: "Level up",
        text: "Collect the blue skill chips, jump on the bugs with Space, and drink a coffee with C for a speed boost.",
      },
    ],
    rect: { x: 656, y: 35, w: 169, h: 120 },
    door: { x: 740, y: 168 },
  },
  {
    id: "library",
    name: "Library",
    icon: "📚",
    blurb: "Skills",
    eyebrow: "SKILLS",
    title: "What I work with.",
    lead: "The languages, tools and courses behind my projects.",
    items: [
      {
        heading: "Programming languages",
        text: "The languages I write in.",
        tags: ["Java", "Python", "C", "C++"],
      },
      {
        heading: "Web development",
        text: "Building pages and storefronts.",
        tags: ["HTML", "CSS", "JavaScript", "PHP"],
      },
      { heading: "Database", text: "Storing and querying data.", tags: ["MySQL", "SQL"] },
      {
        heading: "Tools & technologies",
        text: "What I use day to day.",
        tags: ["Git", "VS Code", "Android Studio"],
      },
      {
        heading: "Core strengths",
        text: "How I work with people.",
        tags: ["Communication", "Analytical Thinking", "Teamwork", "Time Management"],
      },
      {
        heading: "Certifications",
        text: "Python Django; freeCodeCamp coursework in Responsive Web Design, JavaScript and Relational Databases; Kaggle courses in Python, Intro to SQL and Machine Learning; HarvardX CS50: Introduction to Computer Science; Cisco Networking Academy badges in Python Essentials and Introduction to Cybersecurity; HackerRank skill tests in Python, Java and Problem Solving.",
        tags: ["Python Django", "freeCodeCamp", "Kaggle", "HarvardX CS50", "Cisco", "HackerRank"],
      },
    ],
    rect: { x: 46, y: 317, w: 157, h: 120 },
    door: { x: 124, y: 450 },
    lane: 238,
  },
  {
    id: "school",
    name: "School",
    icon: "🎓",
    blurb: "Education",
    eyebrow: "EDUCATION",
    title: "Where I've studied.",
    lead: "Computer science and applications, from school to master's.",
    items: [
      {
        heading: "MCA · 2026 – now",
        text: "Master of Computer Applications at Rajagiri College of Social Sciences.",
      },
      {
        heading: "BCA · 2023 – 2026",
        text: "Bachelor of Computer Applications at Sree Vidyadhiraja College of Arts and Science, Kerala University, Thiruvananthapuram.",
      },
      {
        heading: "Class 12, Computer Science · 2021 – 2023",
        text: "Higher Secondary at SVHSS Clappana, Kerala State Board.",
      },
      { heading: "SSLC · 2021", text: "Secondary School Leaving Certificate, Kerala State Board." },
    ],
    rect: { x: 273, y: 304, w: 165, h: 133 },
    door: { x: 355, y: 450 },
    lane: 238,
  },
  {
    id: "club",
    name: "Sports Club",
    icon: "⚽",
    blurb: "Off the keyboard",
    eyebrow: "ACTIVITIES",
    title: "Away from the screen.",
    lead: "Sport, volunteering and the languages I speak.",
    items: [
      {
        heading: "Football",
        text: "District football player: represented Kollam district from 2018 to 2020.",
      },
      { heading: "Cycling", text: "Road cycling champion, 2024 – 25." },
      { heading: "Skateboarding", text: "Skateboard instructor, 2022 – 2026." },
      {
        heading: "Volunteering",
        text: "National Service Scheme (2023 – 2026), Bharat Scouts and Guides (2021 – 2023), National Cadet Corps (2018 – 2020) and Junior Red Cross (2013 – 2018).",
        tags: ["NSS", "BSG", "NCC", "JRC"],
      },
      { heading: "Languages", text: "English and Malayalam." },
    ],
    rect: { x: 627, y: 332, w: 64, h: 75 },
    door: { x: 659, y: 420 },
    lane: 600,
  },
  {
    id: "post",
    name: "Post Office",
    icon: "✉️",
    blurb: "Contact",
    eyebrow: "CONTACT",
    title: "Send me a letter.",
    lead: "I'm open to internships and entry-level developer roles. Reach out and say hello.",
    items: [
      { heading: "Email", text: "ashek7014@gmail.com", href: "mailto:ashek7014@gmail.com" },
      { heading: "Phone", text: "+91-8129281091", href: "tel:+918129281091" },
      { heading: "Location", text: "Kerala, India (IST)" },
    ],
    rect: { x: 760, y: 335, w: 149, h: 110 },
    door: { x: 834, y: 458 },
    lane: 725,
  },
];
