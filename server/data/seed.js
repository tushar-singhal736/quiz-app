/**
 * QUIZZ v3 — MEGA SEED
 * Seeds every configured quiz from the question database.
 */
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config({ path: "../.env" });
const Quiz = require("../models/Quiz");
const allQuestions = require("./allQuestions");

const quizMeta = [
  { title: "JavaScript Mastery",               description: "Closures, async, prototypes, ES6+.",                   category: "JavaScript",   difficulty: "medium", key: "javascript" },
  { title: "Python Pro",                        description: "Generators, decorators, GIL, OOP.",                   category: "Python",       difficulty: "medium", key: "python" },
  { title: "Java Fundamentals",                 description: "OOP, JVM, Collections, Lambdas, Threads.",            category: "Java",         difficulty: "medium", key: "java" },
  { title: "C / C++ Deep Dive",                 description: "Pointers, memory, STL, templates, RAII.",             category: "C/C++",        difficulty: "hard",   key: "cpp" },
  { title: "DSA — Data Structures & Algorithms",description: "Big O, sorting, trees, graphs, DP.",                  category: "DSA",          difficulty: "hard",   key: "dsa" },
  { title: "DBMS Concepts",                     description: "ACID, SQL, normalization, indexing, NoSQL.",           category: "DBMS",         difficulty: "medium", key: "dbms" },
  { title: "Operating Systems",                 description: "Scheduling, memory, semaphores, deadlock.",            category: "OS",           difficulty: "hard",   key: "os" },
  { title: "Computer Organization & Architecture", description: "Pipelining, cache, RISC/CISC, DMA.",               category: "COA",          difficulty: "hard",   key: "coa" },
  { title: "Computer Networks",                 description: "OSI, TCP/IP, routing, protocols, security.",           category: "Networks",     difficulty: "medium", key: "networks" },
  { title: "Engineering Mathematics",           description: "Calculus, linear algebra, probability, discrete math.",category: "Mathematics",  difficulty: "medium", key: "maths" },
  { title: "React.js Complete",                 description: "Hooks, state, context, performance, patterns.",        category: "React",        difficulty: "medium", key: "reactjs" },
  { title: "Node.js & Express",                 description: "Event loop, streams, middleware, JWT, REST.",          category: "Node.js",      difficulty: "medium", key: "nodejs" },
  { title: "TypeScript Mastery",                description: "Types, generics, decorators, utility types.",          category: "TypeScript",   difficulty: "medium", key: "typescript" },
  { title: "Git & Version Control",             description: "Branching, merge, rebase, workflows.",                 category: "Git",          difficulty: "easy",   key: "git" },
  { title: "System Design",                     description: "Scalability, CAP, caching, microservices, patterns.", category: "SystemDesign", difficulty: "hard",   key: "systemdesign" },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/quizzdb");
    console.log("✅ Connected to MongoDB\n");
    await Quiz.deleteMany({});
    console.log("🗑️  Cleared existing quizzes\n");

    const quizzesToInsert = quizMeta.map((m) => ({
      title: m.title, description: m.description, category: m.category,
      difficulty: m.difficulty, passingScore: 60, isPublished: true,
      questions: allQuestions[m.key],
    }));

    const created = await Quiz.insertMany(quizzesToInsert);
    const totalQs = created.reduce((s, q) => s + q.questions.length, 0);

    console.log(`🌱 Seeded ${created.length} quizzes — ${totalQs} total questions!\n`);
    console.log("─".repeat(62));
    const icons = ["🟡","🐍","☕","⚙️","🌳","🗄️","💻","🔧","🌐","📐","⚛️","🟢","📘","🐙","🏗️"];
    created.forEach((q, i) => {
      console.log(`  ${icons[i]||"📚"}  [${q.difficulty.toUpperCase().padEnd(6)}] ${q.title.padEnd(40)} ${q.questions.length} Qs`);
    });
    console.log("─".repeat(62));
    console.log(`\n✨ Done! ${totalQs} questions ready. Run 'npm run dev'\n`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err.message);
    process.exit(1);
  }
};
seedDB();
