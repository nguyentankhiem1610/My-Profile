// Project content. Edit this file to add or change a project.
const GITHUB_USER = "nguyentankhiem1610";

// Projects with a running website
const LIVE_PROJECTS = [
  {
    name: "Nuti",
    repo: "nuti_learn",
    demo: "https://nutilearn.vercel.app",
    image: "img/project-nuti.webp",
    text: "An English learning app for Vietnamese speakers. Dictionary, translation, flashcards, courses and exercises in one place, on the web, Windows and Android.",
    tags: ["JavaScript", "MongoDB"],
  },
  {
    name: "FunGrid",
    repo: "FunGrid",
    demo: "https://fungrid.vercel.app",
    image: "img/project-fungrid.webp",
    text: "Six party and card games to play with friends in the browser. Create a room, send the 6-character code and start.",
    tags: ["TypeScript", "Vite", "Firebase"],
  },
  {
    name: "Phong Vũ Help Center",
    repo: "phongvu-help-center",
    demo: "https://phongvu-help-center.vercel.app",
    image: "img/project-phongvu.webp",
    text: "Laptop repair service desk. Customers book and track repairs, technicians send quotes, admins manage orders and parts.",
    tags: ["React", "Supabase", "Tailwind CSS"],
  },
];

// Other highlighted projects. "icon" is a name from ICONS in script.js
const MORE_PROJECTS = [
  { name: "RescueFarm", repo: "NHOM_7_MobileApp", icon: "leaf", team: true, tags: ["Java", "Android", "Firebase"], text: "Android marketplace that helps farmers sell produce that needs a buyer soon." },
  { name: "FPT Shop clone", repo: "NHOM_1_WEB", icon: "cart", team: true, tags: ["PHP", "MySQL", "Bootstrap"], text: "Online tech store by Group 1, with a customer storefront and an admin dashboard." },
  { name: "GA & EHO for TSP", repo: "ga-eho-tsp", icon: "route", team: true, tags: ["Python", "Jupyter"], text: "Genetic Algorithm and Elephant Herding Optimization compared on the Traveling Salesman Problem." },
  { name: "Cafe System", repo: "cafe-system", icon: "cup", tags: ["React", "Express", "MySQL"], text: "Cafe management with point of sale, a realtime kitchen screen, stock and staff." },
  { name: "Sổ Chi Tiêu", repo: "Quan_ly_chi_tieu", icon: "wallet", tags: ["Java", "Android", "Room"], text: "Android expense tracker with separate wallets, transfers and entry templates." },
  { name: "LAVA Benchmark", repo: "lava-multimodel-benchmark-complete", icon: "wave", tags: ["Python", "TensorFlow"], text: "Trains and compares six models that detect deepfake voices." },
  { name: "CPU Scheduling", repo: "CPU-Scheduling", icon: "chip", tags: ["C#", "WinForms"], text: "Desktop simulator for FCFS, SJF, Priority and Round Robin scheduling." },
  { name: "Flappy Bird", repo: "Flappy_bird", icon: "bird", tags: ["Python"], text: "The classic one-button game, rebuilt in Python." },
];

// Every public repository: [name, language, last push, is a fork].
// The page also asks GitHub for the current list, so new repositories show up
// by themselves. This copy is used when GitHub cannot be reached.
const ALL_REPOS = [
  ["nuti_learn", "JavaScript", "2026-12-28"],
  ["FunGrid", "TypeScript", "2026-12-27"],
  ["Quan_ly_chi_tieu", "Java", "2026-12-25"],
  ["ga-eho-tsp", "Jupyter Notebook", "2026-12-22", true],
  ["NHOM_7_MobileApp", "Java", "2026-12-21", true],
  ["phongvu-help-center", "JavaScript", "2026-12-19"],
  ["Lab_AI", "Python", "2026-11-06"],
  ["antt_code", null, "2026-10-08"],
  ["code_antt", "C#", "2026-10-08"],
  ["FireBase_Example", "Java", "2026-10-05", true],
  ["Lab_9", "Java", "2026-09-29"],
  ["Lab_8_mobile", "HTML", "2026-09-28"],
  ["Bai_10", "Java", "2026-09-22"],
  ["lava-multimodel-benchmark-complete", "Python", "2026-08-30"],
  ["antt", "Python", "2026-08-27"],
  ["Lab1_mobile", "Java", "2026-08-14"],
  ["My-Profile", "CSS", "2026-07-08"],
  ["aabw-deadline-bot", "TypeScript", "2026-06-19", true],
  ["cafe-manage", "JavaScript", "2026-06-08"],
  ["coffee-management", "JavaScript", "2026-06-08"],
  ["cafe-system", "JavaScript", "2026-06-07"],
  ["NHOM_1_WEB", "PHP", "2026-06-06", true],
  ["cafe-app", "PHP", "2026-05-31"],
  ["DSA_final_Project", "C#", "2026-03-18", true],
  ["Lab9-10", "PHP", "2026-03-12"],
  ["lab8", "PHP", "2026-03-12"],
  ["PHP-MYSQL", null, "2026-02-28"],
  ["manager_php", null, "2026-02-27", true],
  ["Web_B4", "PHP", "2026-01-30"],
  ["Lab3_Web", "JavaScript", "2026-01-22"],
  ["BT2web", "HTML", "2026-01-15"],
  ["BT2", null, "2026-01-15"],
  ["Lab01_Web", "HTML", "2026-01-15"],
  ["Lab1_Web", null, "2026-01-15"],
  ["OOP_final_Project", "C#", "2025-11-16", true],
  ["Lab7_OOP", "C#", "2025-10-07"],
  ["Lab8_OOP", "C#", "2025-10-05"],
  ["Lab10_OOP", "C#", "2025-10-01"],
  ["Lab6_OOP", "C#", "2025-09-20"],
  ["Lab5_OOP", "C#", "2025-09-20"],
  ["Lab4_OOP", "C#", "2025-08-29"],
  ["Lab3_OOP", "C#", "2025-08-25"],
  ["Flappy_bird", "Python", "2025-08-19"],
  ["Lab2_OOP", "C#", "2025-08-18"],
  ["Lab1_OOP1", "C#", "2025-08-12"],
  ["OOP_2", "C#", "2025-08-12"],
  ["SJF", "C#", "2025-05-18"],
  ["Priority", "C#", "2025-05-18"],
  ["RR", "C#", "2025-05-18"],
  ["FCFS", "C#", "2025-05-18"],
  ["CPU-Scheduling", "C#", "2025-05-15"],
].map(([name, language, pushed, fork = false]) => ({ name, language, pushed, fork }));
