// Seed roadmap: your 12-week plan as skills with topics.
// Edit freely: add, remove or rename topics to match your own plan.

export const roadmap = [
  {
    id: "js",
    name: "JavaScript",
    weeks: "Weeks 1-2",
    topics: [
      "Variables, data types, operators",
      "Functions and arrow functions",
      "Array methods (map, filter, reduce)",
      "Objects, destructuring, spread/rest",
      "Closures and scope",
      "Promises and async/await",
      "Fetch API and JSON",
      "DOM manipulation and events",
    ],
  },
  {
    id: "react",
    name: "React",
    weeks: "Weeks 3-5",
    topics: [
      "Components and props",
      "useState and useEffect",
      "Lists, keys, conditional rendering",
      "Forms and controlled inputs",
      "React Router",
      "Fetching data from an API",
      "Context API",
      "Custom hooks",
    ],
  },
  {
    id: "ts",
    name: "TypeScript",
    weeks: "Weeks 4-5",
    topics: [
      "Basic types and interfaces",
      "Functions and generics",
      "Typing React props and state",
      "Convert one project to TypeScript",
    ],
  },
  {
    id: "node",
    name: "Node.js + Express",
    weeks: "Weeks 6-8",
    topics: [
      "Node basics and npm",
      "Express routes and middleware",
      "REST API design (CRUD)",
      "MongoDB or PostgreSQL connection",
      "JWT authentication",
      "Error handling and validation",
      "Environment variables",
    ],
  },
  {
    id: "sql",
    name: "SQL",
    weeks: "Daily, 30 min",
    topics: [
      "SELECT, WHERE, ORDER BY",
      "GROUP BY and HAVING",
      "JOINs (inner, left)",
      "Subqueries",
      "Create, insert, update, delete",
      "Indexes and basic design",
    ],
  },
  {
    id: "dsa",
    name: "DSA",
    weeks: "Weeks 1-12",
    topics: [
      "Arrays and strings",
      "Hashmaps",
      "Two pointers",
      "Sliding window",
      "Stack and queue",
      "Basic recursion",
      "Linked list basics",
    ],
  },
  {
    id: "tools",
    name: "Git + Deploy",
    weeks: "Weeks 9-10",
    topics: [
      "Git branches, merge, pull requests",
      "Deploy frontend on Vercel",
      "Deploy backend on Render",
      "Write a good README",
      "Basic tests (Vitest or Jest)",
    ],
  },
].map((skill) => ({
  ...skill,
  topics: skill.topics.map((title, i) => ({
    id: `${skill.id}-${i}`,
    title,
    done: false,
  })),
}));
