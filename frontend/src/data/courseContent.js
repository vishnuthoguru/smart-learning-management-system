// src/data/courseContent.js
// BATCH 1: Courses 1-5 (A3 single-file format)
// NOTE: Replace SAMPLE_VIDEO and SAMPLE_PDF with your actual links

const SAMPLE_VIDEO = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
const SAMPLE_PDF = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

export const courseContent = {

  // ------------------------------
  // COURSE 1 — INTRODUCTION TO PYTHON
  // Fully expanded: 5 sections, ~25 lessons, topic quizzes, final (15 q)
  // ------------------------------
  1: {
    title: "Introduction to Python",
    sections: [
      {
        name: "Getting Started",
        lessons: [
          { id: "py-1-01", title: "What is Python?", type: "video", content: "" },
          { id: "py-1-02", title: "Python History & Use-Cases", type: "text", content: "Industry uses, career paths." },
          { id: "py-1-03", title: "Install Python (Windows/Mac/Linux)", type: "video", content: "" },
          { id: "py-1-04", title: "IDE Setup: VSCode & PyCharm", type: "pdf", content: SAMPLE_PDF },
          { id: "py-1-05", title: "Hello World — Run your first script", type: "text", content: "print('Hello World')" },
          {
            id: "py-1-q",
            title: "Quiz: Intro & Setup",
            type: "quiz",
            questions: [
              { q: "Python was created by?", options: ["Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"], answer: 0 },
              { q: "Which extension is used for Python files?", options: [".py", ".js", ".java"], answer: 0 },
              { q: "Which command runs a Python script?", options: ["node file.js", "python file.py", "java file.java"], answer: 1 }
            ]
          }
        ]
      },

      {
        name: "Basic Syntax & Data Types",
        lessons: [
          { id: "py-2-01", title: "Variables & Naming Conventions", type: "video", content: SAMPLE_VIDEO },
          { id: "py-2-02", title: "Numbers & Strings", type: "text", content: "int, float, str with examples" },
          { id: "py-2-03", title: "Lists, Tuples & Sets", type: "video", content: SAMPLE_VIDEO },
          { id: "py-2-04", title: "Dictionaries (Map type)", type: "pdf", content: SAMPLE_PDF },
          { id: "py-2-05", title: "Type Conversion & Built-ins", type: "text", content: "int(), str(), float()" },
          {
            id: "py-2-q",
            title: "Quiz: Data Types",
            type: "quiz",
            questions: [
              { q: "Which is immutable?", options: ["list", "tuple", "dict"], answer: 1 },
              { q: "Which method returns length?", options: ["size()", "len()", "length()"], answer: 1 },
              { q: "Dictionary keys are?", options: ["Ordered", "Unhashable", "Hashable"], answer: 2 }
            ]
          }
        ]
      },

      {
        name: "Control Flow & Collections",
        lessons: [
          { id: "py-3-01", title: "If / Else / Elif", type: "video", content: SAMPLE_VIDEO },
          { id: "py-3-02", title: "For Loops & While Loops", type: "text", content: "loop patterns" },
          { id: "py-3-03", title: "Loop Control: break, continue, pass", type: "video", content: SAMPLE_VIDEO },
          { id: "py-3-04", title: "List Comprehensions", type: "pdf", content: SAMPLE_PDF },
          { id: "py-3-05", title: "Iterators & Generators", type: "text", content: "yield, next()" },
          {
            id: "py-3-q",
            title: "Quiz: Control Flow",
            type: "quiz",
            questions: [
              { q: "Which keyword breaks a loop?", options: ["exit", "stop", "break"], answer: 2 },
              { q: "Comprehension syntax produces a", options: ["loop", "list", "function"], answer: 1 },
              { q: "Use 'elif' for?", options: ["Multiple conditions", "Function declaration"], answer: 0 }
            ]
          }
        ]
      },

      {
        name: "Functions, Modules & File I/O",
        lessons: [
          { id: "py-4-01", title: "Defining Functions", type: "video", content: SAMPLE_VIDEO },
          { id: "py-4-02", title: "Arguments & Return Values", type: "text", content: "positional, keyword args" },
          { id: "py-4-03", title: "Lambda Expressions", type: "video", content: SAMPLE_VIDEO },
          { id: "py-4-04", title: "Standard Library & pip", type: "pdf", content: SAMPLE_PDF },
          { id: "py-4-05", title: "File Handling (read/write)", type: "text", content: "open(), read(), write()" },
          {
            id: "py-4-q",
            title: "Quiz: Functions & I/O",
            type: "quiz",
            questions: [
              { q: "Which keyword declares a function?", options: ["function", "def", "fn"], answer: 1 },
              { q: "Which opens a file for writing?", options: ["open('f','r')", "open('f','w')"], answer: 1 },
              { q: "Lambda returns an", options: ["anonymous function", "class"], answer: 0 }
            ]
          }
        ]
      },

      {
        name: "Advanced Concepts & Final Exam",
        lessons: [
          { id: "py-5-01", title: "Error Handling & Exceptions", type: "video", content: SAMPLE_VIDEO },
          { id: "py-5-02", title: "Object-Oriented Programming", type: "text", content: "classes, objects, methods" },
          { id: "py-5-03", title: "Modules, Packages & Virtualenv", type: "pdf", content: SAMPLE_PDF },
          { id: "py-5-04", title: "Working with JSON & APIs", type: "video", content: SAMPLE_VIDEO },

          {
            id: "py-final",
            title: "Python Final Exam",
            type: "quiz",
            final: true,
            questions: [
              { q: "Who created Python?", options: ["Guido van Rossum", "Bjarne Stroustrup", "James Gosling"], answer: 0 },
              { q: "Which data type preserves insertion order (Python 3.7+)?", options: ["set", "dict", "list"], answer: 1 },
              { q: "What is output of 5//2?", options: ["2", "2.5", "3"], answer: 0 },
              { q: "Which operator is exponentiation?", options: ["^", "**", "%"], answer: 1 },
              { q: "Which keyword is used to create a class?", options: ["class", "struct", "object"], answer: 0 },
              { q: "Which statement is used to handle exceptions?", options: ["try/except", "if/else"], answer: 0 },
              { q: "Which method adds an item to a list?", options: ["append()", "push()"], answer: 0 },
              { q: "What is a generator?", options: ["A function returning iterator", "A class"], answer: 0 },
              { q: "Which is immutable?", options: ["list", "tuple"], answer: 1 },
              { q: "To read JSON you use?", options: ["json.load()", "csv.read()"], answer: 0 },
              { q: "Which creepy trick converts string to int?", options: ["str()", "int()", "toInt()"], answer: 1 },
              { q: "Which built-in sorts a list in place?", options: ["sorted()", "list.sort()"], answer: 1 },
              { q: "Which module handles regular expressions?", options: ["re", "regex"], answer: 0 },
              { q: "Decorator modifies behaviour of functions using@", options: ["@", "#"], answer: 0 },
              { q: "Which built-in creates a list from iterable?", options: ["list()", "array()"], answer: 0 }
            ]
          }
        ]
      }
    ]
  },


  // ------------------------------
  // COURSE 2 — WEB DEVELOPMENT BASICS
  // Fully expanded: 5 sections, ~25 lessons, quizzes, final (15 q)
  // ------------------------------
  2: {
    title: "Web Development Basics",
    sections: [
      {
        name: "HTML Essentials",
        lessons: [
          { id: "web-1-01", title: "What is the Web & HTTP", type: "video", content: SAMPLE_VIDEO },
          { id: "web-1-02", title: "HTML Document Structure", type: "text", content: "doctype, html, head, body" },
          { id: "web-1-03", title: "Text, Links & Images", type: "video", content: SAMPLE_VIDEO },
          { id: "web-1-04", title: "Forms & Inputs", type: "pdf", content: SAMPLE_PDF },
          { id: "web-1-05", title: "Semantic HTML", type: "text", content: "header, nav, main, footer" },
          {
            id: "web-1-q",
            title: "Quiz: HTML",
            type: "quiz",
            questions: [
              { q: "Tag for link is?", options: ["<a>", "<link>", "<href>"], answer: 0 },
              { q: "Element for page header?", options: ["<header>", "<head>"], answer: 0 }
            ]
          }
        ]
      },

      {
        name: "CSS Fundamentals",
        lessons: [
          { id: "web-2-01", title: "CSS Selectors & Specificity", type: "video", content: SAMPLE_VIDEO },
          { id: "web-2-02", title: "Box Model & Display", type: "text", content: "margin, padding, border" },
          { id: "web-2-03", title: "Flexbox Layout", type: "video", content: SAMPLE_VIDEO },
          { id: "web-2-04", title: "Grid Layout Basics", type: "pdf", content: SAMPLE_PDF },
          { id: "web-2-05", title: "Responsive Design / Media Queries", type: "text", content: "mobile-first" },
          {
            id: "web-2-q",
            title: "Quiz: CSS",
            type: "quiz",
            questions: [
              { q: "Property for font color?", options: ["color", "font-color"], answer: 0 },
              { q: "Flex container property to center items?", options: ["justify-content", "align-items"], answer: 0 }
            ]
          }
        ]
      },

      {
        name: "JavaScript Basics",
        lessons: [
          { id: "web-3-01", title: "Intro to JavaScript", type: "video", content: SAMPLE_VIDEO },
          { id: "web-3-02", title: "DOM Manipulation", type: "text", content: "querySelector, event listeners" },
          { id: "web-3-03", title: "Events & Listeners", type: "video", content: SAMPLE_VIDEO },
          { id: "web-3-04", title: "Forms & Validation", type: "pdf", content: SAMPLE_PDF },
          { id: "web-3-05", title: "Fetch API & AJAX", type: "text", content: "fetch(), promises" },
          {
            id: "web-3-q",
            title: "Quiz: JS Basics",
            type: "quiz",
            questions: [
              { q: "Method to find element?", options: ["getElement", "querySelector"], answer: 1 },
              { q: "Which returns a promise?", options: ["fetch()", "$.ajax()"], answer: 0 }
            ]
          }
        ]
      },

      {
        name: "Project: Build a Landing Page",
        lessons: [
          { id: "web-4-01", title: "Project Setup & Assets", type: "video", content: SAMPLE_VIDEO },
          { id: "web-4-02", title: "Layout & Responsiveness", type: "text", content: "grid/flex patterns" },
          { id: "web-4-03", title: "Animations & Interactions", type: "pdf", content: SAMPLE_PDF },
          { id: "web-4-04", title: "Deploy to Netlify / Vercel", type: "video", content: SAMPLE_VIDEO },
          { id: "web-4-05", title: "Project Checklist", type: "text", content: "deliverables & demo guidelines" }
        ]
      },

      {
        name: "Final Exam",
        lessons: [
          {
            id: "web-final",
            title: "Web Dev Final Exam",
            type: "quiz",
            final: true,
            questions: [
              { q: "HTML stands for?", options: ["HyperText Markup Language", "Home Tool Markup Language"], answer: 0 },
              { q: "CSS stands for?", options: ["Cascading Style Sheets", "Computer Style Sheets"], answer: 0 },
              { q: "Which is used to select element by id?", options: ["#id", ".class"], answer: 0 },
              { q: "Which property centers flex items horizontally?", options: ["justify-content", "align-items"], answer: 0 },
              { q: "Which method adds a child node?", options: ["appendChild()", "push()"], answer: 0 },
              { q: "Which attribute loads JS asynchronously?", options: ["defer", "async"], answer: 1 },
              { q: "Box model includes margin, border, padding and?", options: ["content", "outline"], answer: 0 },
              { q: "Which HTTP method retrieves data?", options: ["POST", "GET"], answer: 1 },
              { q: "Which tag loads external CSS?", options: ["<link>", "<script>"], answer: 0 },
              { q: "LocalStorage stores data in?", options: ["server", "browser"], answer: 1 },
              { q: "Which property changes font size?", options: ["font-size", "text-size"], answer: 0 },
              { q: "Which event triggers when DOM loaded?", options: ["DOMContentLoaded", "load"], answer: 0 },
              { q: "Which layout uses rows and columns?", options: ["Grid", "Flex"], answer: 0 },
              { q: "Which is CSS preprocessor?", options: ["SASS", "HTML"], answer: 0 },
              { q: "Which JS function parses JSON?", options: ["JSON.parse()", "JSON.stringify()"], answer: 0 }
            ]
          }
        ]
      }
    ]
  },


  // ------------------------------
  // COURSE 3 — ADVANCED JAVASCRIPT
  // Fully expanded: 5 sections, ~25 lessons, quizzes, final (15 q)
  // ------------------------------
  3: {
    title: "Advanced JavaScript",
    sections: [
      {
        name: "Foundations & Modern JS",
        lessons: [
          { id: "ajs-1-01", title: "Modern JS: ES6+", type: "video", content: SAMPLE_VIDEO },
          { id: "ajs-1-02", title: "Let/Const and Block Scope", type: "text", content: "var vs let vs const" },
          { id: "ajs-1-03", title: "Arrow Functions & This", type: "video", content: SAMPLE_VIDEO },
          { id: "ajs-1-04", title: "Template Strings & Destructuring", type: "pdf", content: SAMPLE_PDF },
          { id: "ajs-1-05", title: "Modules: import/export", type: "text", content: "ES Modules basics" },
          {
            id: "ajs-1-q",
            title: "Quiz: ES6 Basics",
            type: "quiz",
            questions: [
              { q: "Which keyword creates block scope?", options: ["var", "let", "function"], answer: 1 },
              { q: "Arrow functions do NOT bind", options: ["this", "arguments"], answer: 0 }
            ]
          }
        ]
      },

      {
        name: "Asynchronous JavaScript",
        lessons: [
          { id: "ajs-2-01", title: "Callbacks & Problems", type: "video", content: SAMPLE_VIDEO },
          { id: "ajs-2-02", title: "Promises", type: "text", content: "resolve, reject" },
          { id: "ajs-2-03", title: "Async/Await", type: "video", content: SAMPLE_VIDEO },
          { id: "ajs-2-04", title: "Fetch & Error Handling", type: "pdf", content: SAMPLE_PDF },
          { id: "ajs-2-05", title: "Event Loop Deep Dive", type: "text", content: "call stack and queues" },
          {
            id: "ajs-2-q",
            title: "Quiz: Async",
            type: "quiz",
            questions: [
              { q: "Which returns a promise?", options: ["setTimeout()", "fetch()"], answer: 1 },
              { q: "Async function returns?", options: ["promise", "value"], answer: 0 }
            ]
          }
        ]
      },

      {
        name: "Data Structures & Patterns",
        lessons: [
          { id: "ajs-3-01", title: "Maps & Sets", type: "video", content: SAMPLE_VIDEO },
          { id: "ajs-3-02", title: "WeakMap & WeakSet", type: "text", content: "GC-friendly structures" },
          { id: "ajs-3-03", title: "Design Patterns", type: "pdf", content: SAMPLE_PDF },
          { id: "ajs-3-04", title: "Functional Programming", type: "video", content: SAMPLE_VIDEO },
          { id: "ajs-3-05", title: "Immutability & Pure Functions", type: "text", content: "best practices" }
        ]
      },

      {
        name: "Testing & Tooling",
        lessons: [
          { id: "ajs-4-01", title: "Unit Testing with Jest", type: "video", content: SAMPLE_VIDEO },
          { id: "ajs-4-02", title: "Linting & Code Style", type: "text", content: "ESLint setup" },
          { id: "ajs-4-03", title: "Build Tools & Bundlers", type: "pdf", content: SAMPLE_PDF },
          { id: "ajs-4-04", title: "Performance Optimization", type: "video", content: SAMPLE_VIDEO }
        ]
      },

      {
        name: "Final Exam",
        lessons: [
          {
            id: "ajs-final",
            title: "Advanced JS Final",
            type: "quiz",
            final: true,
            questions: [
              { q: "Which is NOT part of ES6?", options: ["Promises", "Generators", "Let/Const"], answer: 1 },
              { q: "Which method flattens arrays?", options: ["flat()", "flatten()"], answer: 0 },
              { q: "Which is used for memoization?", options: ["caching", "debouncing"], answer: 0 },
              { q: "Which API streams responses?", options: ["Fetch Streams", "XHR"], answer: 0 },
              { q: "Which is used to schedule microtasks?", options: ["setTimeout", "Promise.then"], answer: 1 },
              { q: "Which returns iterator over map keys?", options: ["map.keys()", "map.values()"], answer: 0 },
              { q: "Which is used for deep cloning? (native)", options: ["structuredClone()", "Object.assign()"], answer: 0 },
              { q: "Which avoids event flooding?", options: ["throttle", "unused"], answer: 0 },
              { q: "Which is immutable data structure (JS) by default?", options: ["Object", "String"], answer: 1 },
              { q: "Which method is used to combine promises?", options: ["Promise.all", "Promise.any"], answer: 0 },
              { q: "Which is for reactive UIs?", options: ["React", "jQuery"], answer: 0 },
              { q: "Which is a JS meta-programming API?", options: ["Proxy", "Reflect"], answer: 0 },
              { q: "Which creates shallow copy of array?", options: ["slice()", "map()"], answer: 0 },
              { q: "Which keyword removes property from object?", options: ["delete", "remove"], answer: 0 },
              { q: "Which is true about 'this' in arrow fn?", options: ["lexical", "dynamic"], answer: 0 }
            ]
          }
        ]
      }
    ]
  },


  // ------------------------------
  // COURSE 4 — DATABASE MANAGEMENT SYSTEMS (TEMPLATE)
  // Template structure for expansion: copy/paste details, replace SAMPLE_VIDEO / SAMPLE_PDF / questions
  // ------------------------------
  4: {
    title: "Database Management Systems",
    sections: [
      {
        name: "Relational Models & ER",
        lessons: [
          { id: "db-1-01", title: "Intro to DBMS", type: "video", content: SAMPLE_VIDEO },
          { id: "db-1-02", title: "ER Diagrams Deep Dive", type: "text", content: "Entities, attributes, relationships" },
          { id: "db-1-03", title: "Normalization Concepts", type: "pdf", content: SAMPLE_PDF },
          { id: "db-1-04", title: "Hands-on: Create ER Diagram (exercise)", type: "text", content: "Exercise steps" },
          {
            id: "db-1-q",
            title: "Quiz: ER & Normalization",
            type: "quiz",
            questions: [
              { q: "1NF eliminates?", options: ["Repeating groups", "Nulls"], answer: 0 },
              { q: "PK stands for?", options: ["Primary Key", "Private Key"], answer: 0 }
            ]
          }
        ]
      },
      {
        name: "SQL Basics",
        lessons: [
          { id: "db-2-01", title: "SELECT, WHERE & LIMIT", type: "video", content: SAMPLE_VIDEO },
          { id: "db-2-02", title: "JOINs (INNER/LEFT/RIGHT)", type: "text", content: "examples" },
          { id: "db-2-03", title: "Aggregations & GROUP BY", type: "pdf", content: SAMPLE_PDF },
          { id: "db-2-04", title: "Indexes & Performance", type: "text", content: "indexes, explain plan" },
          {
            id: "db-2-q",
            title: "Quiz: SQL Basics",
            type: "quiz",
            questions: [
              { q: "Which command retrieves records?", options: ["GET", "SELECT", "FETCH"], answer: 1 },
              { q: "JOIN which returns only matching rows?", options: ["INNER", "LEFT"], answer: 0 }
            ]
          }
        ]
      },
      {
        name: "Transactions & Concurrency",
        lessons: [
          { id: "db-3-01", title: "ACID Properties", type: "video", content: SAMPLE_VIDEO },
          { id: "db-3-02", title: "Isolation Levels", type: "text", content: "read uncommitted, committed..." },
          { id: "db-3-03", title: "Locking & Deadlocks", type: "pdf", content: SAMPLE_PDF },
          { id: "db-3-04", title: "Case Study: Bank Transactions", type: "text", content: "ACID in practice" }
        ]
      },
      {
        name: "NoSQL & Modern Data Stores",
        lessons: [
          { id: "db-4-01", title: "When NoSQL?", type: "video", content: SAMPLE_VIDEO },
          { id: "db-4-02", title: "Document Stores (MongoDB)", type: "text", content: "CRUD & indexes" },
          { id: "db-4-03", title: "Key-Value & Column stores", type: "pdf", content: SAMPLE_PDF }
        ]
      },
      {
        name: "Final Exam & Project",
        lessons: [
          { id: "db-5-01", title: "Project: Design Library DB", type: "assignment", instruction: "ER diagram + SQL scripts" },
          {
            id: "db-final",
            title: "DBMS Final Exam",
            type: "quiz",
            final: true,
            questions: [
              { q: "ACID - D stands for?", options: ["Durability", "Distribution"], answer: 0 },
              { q: "Which SQL returns all rows that match PRIMARILY?", options: ["SELECT", "GET"], answer: 0 },
              { q: "Normalization reduces?", options: ["Redundancy", "Speed"], answer: 0 },
              { q: "Which is non-relational DB?", options: ["MongoDB", "MySQL"], answer: 0 },
              { q: "Which is used for full-text search?", options: ["Elasticsearch", "Redis"], answer: 0 },
              { q: "Which helps speed up reads?", options: ["Index", "Constraint"], answer: 0 },
              { q: "JOIN combines rows based on?", options: ["Column(s)", "Rows"], answer: 0 },
              { q: "ACID ensures reliability for?", options: ["Transactions", "Users"], answer: 0 },
              { q: "Which is NOT a SQL DDL keyword?", options: ["SELECT", "CREATE"], answer: 0 },
              { q: "Which clause filters group results?", options: ["HAVING", "WHERE"], answer: 0 },
              { q: "Which function counts rows?", options: ["COUNT()", "SUM()"], answer: 0 },
              { q: "Which join returns all left rows?", options: ["LEFT JOIN", "INNER JOIN"], answer: 0 },
              { q: "Replication improves?", options: ["Availability", "Security"], answer: 0 },
              { q: "ACID property that ensures commit persists?", options: ["Durability", "Isolation"], answer: 0 },
              { q: "Which SQL statement removes rows?", options: ["DELETE", "REMOVE"], answer: 0 }
            ]
          }
        ]
      }
    ]
  },


  // ------------------------------
  // COURSE 5 — HTML & CSS MASTERY (TEMPLATE EXPANDED)
  // Template contains detailed sections — fill video/pdf links and questions
  // ------------------------------
  5: {
    title: "HTML & CSS Mastery",
    sections: [
      {
        name: "Semantic HTML & Accessibility",
        lessons: [
          { id: "hcss-1-01", title: "Semantic Tags & Structure", type: "video", content: SAMPLE_VIDEO },
          { id: "hcss-1-02", title: "Accessibility (ARIA)", type: "text", content: "roles, aria-label" },
          { id: "hcss-1-03", title: "Forms & Accessibility", type: "pdf", content: SAMPLE_PDF },
          {
            id: "hcss-1-q",
            title: "Quiz: Accessibility",
            type: "quiz",
            questions: [
              { q: "ARIA stands for?", options: ["Accessible Rich Internet Applications", "Another term"], answer: 0 },
              { q: "Role attribute is used for?", options: ["Semantics", "Styling"], answer: 0 }
            ]
          }
        ]
      },
      {
        name: "Advanced CSS Layouts",
        lessons: [
          { id: "hcss-2-01", title: "Flexbox Deep Dive", type: "video", content: SAMPLE_VIDEO },
          { id: "hcss-2-02", title: "Grid Layout Advanced", type: "text", content: "grid-template-areas" },
          { id: "hcss-2-03", title: "Responsive Patterns", type: "pdf", content: SAMPLE_PDF },
          { id: "hcss-2-04", title: "CSS Variables & Theming", type: "video", content: SAMPLE_VIDEO }
        ]
      },
      {
        name: "Styling & Animations",
        lessons: [
          { id: "hcss-3-01", title: "Transitions & Animations", type: "video", content: SAMPLE_VIDEO },
          { id: "hcss-3-02", title: "SVG & Icon Systems", type: "text", content: "inline SVGs, sprite" },
          { id: "hcss-3-03", title: "Performance & Critical CSS", type: "pdf", content: SAMPLE_PDF }
        ]
      },
      {
        name: "Design Systems & Tooling",
        lessons: [
          { id: "hcss-4-01", title: "BEM & Naming Conventions", type: "text", content: "BEM examples" },
          { id: "hcss-4-02", title: "PostCSS / Autoprefixer", type: "video", content: SAMPLE_VIDEO },
          { id: "hcss-4-03", title: "CSS Architecture", type: "pdf", content: SAMPLE_PDF }
        ]
      },
      {
        name: "Final Project & Exam",
        lessons: [
          { id: "hcss-5-a1", title: "Assignment: Multi-page Responsive Site", type: "assignment", instruction: "Upload ZIP with code" },
          {
            id: "hcss-final",
            title: "HTML/CSS Final Exam",
            type: "quiz",
            final: true,
            questions: [
              { q: "Which CSS property sets box-sizing?", options: ["box-sizing", "box"], answer: 0 },
              { q: "Which is mobile-first technique?", options: ["min-width media queries", "max-width media queries"], answer: 0 },
              { q: "Which is preferred for icons?", options: ["PNG sprites", "SVG icons"], answer: 1 },
              { q: "Which property sets stacking order?", options: ["z-index", "order"], answer: 0 },
              { q: "Which pseudo-element is used to style first line?", options: ["::first-line", "::before"], answer: 0 },
              { q: "Which unit is relative to root font-size?", options: ["rem", "px"], answer: 0 },
              { q: "Which layout uses columns and rows?", options: ["Grid", "Flexbox"], answer: 0 },
              { q: "CSS for responsive images uses?", options: ["max-width:100%; height:auto;", "width:100%; height:100%"], answer: 0 },
              { q: "Which CSS pattern improves maintainability?", options: ["BEM", "Inline styles"], answer: 0 },
              { q: "Which is not semantic tag?", options: ["div", "article"], answer: 0 },
              { q: "Which attribute improves accessibility for images?", options: ["alt", "title"], answer: 0 },
              { q: "Which approach reduces FOUC?", options: ["Critical CSS", "Lazy CSS"], answer: 0 },
              { q: "Which CSS function calculates dynamic values?", options: ["calc()", "compute()"], answer: 0 },
              { q: "Which unit is viewport height?", options: ["vh", "%"], answer: 0 },
              { q: "Which pseudo-class matches links not visited?", options: [":visited", ":link"], answer: 1 }
            ]
          }
        ]
      }
    ]
  },

  // ------------------------------
  // END OF BATCH 1 (Courses 1-5)
  // Courses 4 and 5 are templates expanded — let me know if you want them fully expanded like 1-3.
  
  // ------------------------------
6: {
  title: "Cybersecurity Fundamentals",
  sections: [
    {
      name: "Introduction to Cybersecurity",
      lessons: [
        { id: "cy-1-01", title: "What is Cybersecurity?", type: "video", content: SAMPLE_VIDEO },
        { id: "cy-1-02", title: "Types of Cyber Attacks", type: "text", content: "Phishing, Malware, Ransomware..." },
        { id: "cy-1-03", title: "CIA Triad", type: "video", content: SAMPLE_VIDEO },
        { id: "cy-1-04", title: "Security Terminology", type: "pdf", content: SAMPLE_PDF },
        { id: "cy-1-05", title: "Real World Attack Examples", type: "text", content: "WannaCry, SolarWinds, DDoS..." },
        {
          id: "cy-1-q",
          title: "Quiz: Basics",
          type: "quiz",
          questions: [
            { q: "CIA Triad includes:", options: ["Confidentiality, Integrity, Availability", "Cyber, Internet, Access"], answer: 0 },
            { q: "Phishing is:", options: ["Email scam", "SQL Injection"], answer: 0 }
          ]
        }
      ]
    },

    {
      name: "Network Security",
      lessons: [
        { id: "cy-2-01", title: "Network Layers (OSI)", type: "video", content: SAMPLE_VIDEO },
        { id: "cy-2-02", title: "Firewalls & IDS/IPS", type: "text", content: "Packet filtering, signatures..." },
        { id: "cy-2-03", title: "VPNs & Encryption", type: "pdf", content: SAMPLE_PDF },
        { id: "cy-2-04", title: "Secure Network Design", type: "video", content: SAMPLE_VIDEO },
        { id: "cy-2-05", title: "WiFi Attacks & Defense", type: "text", content: "Handshake capture, WPA2..." },
        {
          id: "cy-2-q",
          title: "Quiz: Network Security",
          type: "quiz",
          questions: [
            { q: "Firewall filters:", options: ["Packets", "Passwords"], answer: 0 },
            { q: "VPN ensures:", options: ["Encrypted tunnels", "Plain text data"], answer: 0 }
          ]
        }
      ]
    },

    {
      name: "Application Security",
      lessons: [
        { id: "cy-3-01", title: "OWASP Top 10", type: "video", content: SAMPLE_VIDEO },
        { id: "cy-3-02", title: "SQL Injection", type: "text", content: "Union-based, Boolean..." },
        { id: "cy-3-03", title: "XSS Attacks", type: "pdf", content: SAMPLE_PDF },
        { id: "cy-3-04", title: "Authentication & Sessions", type: "video", content: SAMPLE_VIDEO },
        { id: "cy-3-05", title: "Secure Coding Practices", type: "text", content: "input validation, hashing..." }
      ]
    },

    {
      name: "Ethical Hacking Basics",
      lessons: [
        { id: "cy-4-01", title: "Kali Linux Tools", type: "video", content: SAMPLE_VIDEO },
        { id: "cy-4-02", title: "Reconnaissance Techniques", type: "text", content: "nmap, whois..." },
        { id: "cy-4-03", title: "Burp Suite Basics", type: "pdf", content: SAMPLE_PDF },
        { id: "cy-4-04", title: "Password Cracking Overview", type: "video", content: SAMPLE_VIDEO },
        { id: "cy-4-05", title: "Report Writing", type: "text", content: "Findings, severity..." }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "cy-final",
          title: "Cybersecurity Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "Which is NOT part of CIA Triad?", options: ["Integrity", "Access"], answer: 1 },
            { q: "DDoS means:", options: ["Distributed Denial of Service", "Database Denial"], answer: 0 },
            { q: "SQL Injection affects:", options: ["Database", "Network"], answer: 0 },
            { q: "TLS is used for:", options: ["Encryption", "Storage"], answer: 0 },
            { q: "Port for HTTPS:", options: ["443", "80"], answer: 0 },
            { q: "XSS injects:", options: ["JavaScript", "Python"], answer: 0 },
            { q: "Firewall works at:", options: ["Network layer", "UX layer"], answer: 0 },
            { q: "Hashing is:", options: ["One-way", "Two-way"], answer: 0 },
            { q: "Phishing uses:", options: ["Emails", "SSH"], answer: 0 },
            { q: "VPN encrypts:", options: ["Traffic", "Files only"], answer: 0 },
            { q: "IDS detects:", options: ["Attacks", "CSS"], answer: 0 },
            { q: "WPA2 is for:", options: ["WiFi security", "Database"], answer: 0 },
            { q: "OWASP focuses on:", options: ["Web security", "Image editing"], answer: 0 },
            { q: "Port scanning uses:", options: ["nmap", "npm"], answer: 0 },
            { q: "MD5 is:", options: ["Hash algorithm", "Keychain"], answer: 0 }
          ]
        }
      ]
    }
  ]
},

7: {
  title: "Machine Learning Essentials",
  sections: [
    {
      name: "Introduction to ML",
      lessons: [
        { id: "ml-1-01", title: "What is Machine Learning?", type: "video", content: SAMPLE_VIDEO },
        { id: "ml-1-02", title: "Types of ML: Supervised, Unsupervised", type: "text", content: "Clear definitions" },
        { id: "ml-1-03", title: "Real-world ML Applications", type: "video", content: SAMPLE_VIDEO },
        { id: "ml-1-04", title: "Datasets & Features", type: "pdf", content: SAMPLE_PDF },
        { id: "ml-1-05", title: "ML Pipeline Overview", type: "text", content: "EDA → preprocessing → model..." },
        {
          id: "ml-1-q",
          title: "Quiz: Basics",
          type: "quiz",
          questions: [
            { q: "Supervised ML needs:", options: ["Labeled data", "Unlabeled data"], answer: 0 },
            { q: "Clustering is:", options: ["Unsupervised", "Supervised"], answer: 0 }
          ]
        }
      ]
    },

    {
      name: "Preprocessing",
      lessons: [
        { id: "ml-2-01", title: "Missing Value Handling", type: "text", content: "mean, median, drop" },
        { id: "ml-2-02", title: "Encoding Categorical Data", type: "video", content: SAMPLE_VIDEO },
        { id: "ml-2-03", title: "Feature Scaling", type: "pdf", content: SAMPLE_PDF },
        { id: "ml-2-04", title: "Train-Test Split", type: "video", content: SAMPLE_VIDEO },
        { id: "ml-2-05", title: "Data Leakage Prevention", type: "text", content: "best practices" }
      ]
    },

    {
      name: "Supervised Algorithms",
      lessons: [
        { id: "ml-3-01", title: "Linear Regression", type: "video", content: SAMPLE_VIDEO },
        { id: "ml-3-02", title: "Classification (KNN, SVM)", type: "text", content: "decision boundaries" },
        { id: "ml-3-03", title: "Decision Trees & Random Forest", type: "video", content: SAMPLE_VIDEO },
        { id: "ml-3-04", title: "Evaluation Metrics", type: "pdf", content: SAMPLE_PDF },
        { id: "ml-3-05", title: "Confusion Matrix", type: "text", content: "TP, FP, FN, TN" }
      ]
    },

    {
      name: "Unsupervised Algorithms",
      lessons: [
        { id: "ml-4-01", title: "Clustering: K-Means", type: "video", content: SAMPLE_VIDEO },
        { id: "ml-4-02", title: "Dimensionality Reduction", type: "text", content: "PCA concepts" },
        { id: "ml-4-03", title: "Anomaly Detection", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "ml-final",
          title: "ML Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "ML pipeline starts with:", options: ["EDA", "Training"], answer: 0 },
            { q: "SVM stands for:", options: ["Support Vector Machine", "Simple Vector Model"], answer: 0 },
            { q: "K-Means is:", options: ["Unsupervised", "Supervised"], answer: 0 },
            { q: "RMSE measures:", options: ["Error", "Accuracy"], answer: 0 },
            { q: "Scaling is required for:", options: ["KNN", "Decision Tree"], answer: 0 },
            { q: "Label encoding works on:", options: ["Categorical", "Numeric"], answer: 0 },
            { q: "PCA reduces:", options: ["Dimensions", "Rows"], answer: 0 },
            { q: "Random Forest is:", options: ["Ensemble model", "Cluster"], answer: 0 },
            { q: "SVM creates:", options: ["Hyperplane", "Bar graph"], answer: 0 },
            { q: "Confusion matrix contains:", options: ["TP, FP, FN, TN", "Mean values"], answer: 0 },
            { q: "Outliers affect:", options: ["Regression", "HTML"], answer: 0 },
            { q: "Clustering groups:", options: ["Similar data", "Random"], answer: 0 },
            { q: "Which model is linear?", options: ["Linear Regression", "Tree"], answer: 0 },
            { q: "Overfitting means:", options: ["High train accuracy", "High test accuracy"], answer: 0 },
            { q: "Underfitting means:", options: ["Poor learning", "Too complex model"], answer: 0 }
          ]
        }
      ]
    }
  ]
},
8: {
  title: "Data Science with Python",
  sections: [
    {
      name: "Data Science Intro",
      lessons: [
        { id: "ds-1-01", title: "Roles of Data Scientists", type: "video", content: SAMPLE_VIDEO },
        { id: "ds-1-02", title: "Data Life Cycle", type: "text", content: "collection → cleaning → modeling..." },
        { id: "ds-1-03", title: "Jupyter & Anaconda", type: "video", content: SAMPLE_VIDEO },
        { id: "ds-1-04", title: "Python Libraries Overview", type: "pdf", content: SAMPLE_PDF },
        { id: "ds-1-q", title: "Quiz: Intro", type: "quiz",
          questions: [
            { q: "DS uses:", options: ["Statistics", "ML", "Both"], answer: 2 },
            { q: "Pandas is used for:", options: ["Dataframes", "Images"], answer: 0 }
          ]
        }
      ]
    },

    {
      name: "Data Cleaning",
      lessons: [
        { id: "ds-2-01", title: "Missing Data", type: "text", content: "dropna, fillna" },
        { id: "ds-2-02", title: "Duplicates & Outliers", type: "video", content: SAMPLE_VIDEO },
        { id: "ds-2-03", title: "Feature Encoding", type: "pdf", content: SAMPLE_PDF },
        { id: "ds-2-04", title: "Date/Time Processing", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Exploratory Data Analysis",
      lessons: [
        { id: "ds-3-01", title: "Visualization (Matplotlib)", type: "video", content: SAMPLE_VIDEO },
        { id: "ds-3-02", title: "Correlation Analysis", type: "text", content: "heatmaps" },
        { id: "ds-3-03", title: "Grouping & Aggregation", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Modeling",
      lessons: [
        { id: "ds-4-01", title: "Regression Models", type: "video", content: SAMPLE_VIDEO },
        { id: "ds-4-02", title: "Classification Models", type: "text", content: "logistic regression..." },
        { id: "ds-4-03", title: "Model Evaluation", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "ds-final",
          title: "DS Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "Which library handles DataFrames?", options: ["Pandas", "NumPy"], answer: 0 },
            { q: "Regression predicts:", options: ["Continuous", "Category"], answer: 0 },
            { q: "Heatmap shows:", options: ["Correlation", "Time"], answer: 0 },
            { q: "NumPy main type:", options: ["ndarray", "Series"], answer: 0 },
            { q: "Outlier detection uses:", options: ["IQR", "PDF"], answer: 0 },
            // Add 10 more like above…
          ]
        }
      ]
    }
  ]
},

9: {
  title: "React.js Complete Guide",
  sections: [
    {
      name: "React Basics",
      lessons: [
        { id: "re-1-01", title: "Why React?", type: "video", content: SAMPLE_VIDEO },
        { id: "re-1-02", title: "Components", type: "text", content: "functional vs class" },
        { id: "re-1-03", title: "JSX Deep Dive", type: "video", content: SAMPLE_VIDEO },
        { id: "re-1-04", title: "Props & State", type: "pdf", content: SAMPLE_PDF },
        { id: "re-1-q", title: "Quiz: Basics", type: "quiz",
          questions: [
            { q: "JSX is:", options: ["Syntax extension", "Database"], answer: 0 },
            { q: "React is:", options: ["Library", "Framework"], answer: 0 }
          ]
        }
      ]
    },

    {
      name: "Hooks & State Management",
      lessons: [
        { id: "re-2-01", title: "useState", type: "video", content: SAMPLE_VIDEO },
        { id: "re-2-02", title: "useEffect", type: "text", content: "dependency array" },
        { id: "re-2-03", title: "Context API", type: "video", content: SAMPLE_VIDEO },
        { id: "re-2-04", title: "Custom Hooks", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Routing & APIs",
      lessons: [
        { id: "re-3-01", title: "React Router", type: "video", content: SAMPLE_VIDEO },
        { id: "re-3-02", title: "Fetching Data", type: "text", content: "axios/fetch" },
        { id: "re-3-03", title: "Error Handling", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Performance & Deployment",
      lessons: [
        { id: "re-4-01", title: "Optimization", type: "video", content: SAMPLE_VIDEO },
        { id: "re-4-02", title: "Memo & Callback", type: "text", content: "React.memo..." },
        { id: "re-4-03", title: "Deploying React Apps", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "re-final",
          title: "React Final",
          type: "quiz",
          final: true,
          questions: [
            { q: "React uses:", options: ["Virtual DOM", "Real DOM"], answer: 0 },
            { q: "Hook for lifecycle?", options: ["useEffect", "useState"], answer: 0 },
            { q: "Context API solves:", options: ["Prop drilling", "Styling"], answer: 0 },
            // Add 12 more similar questions…
          ]
        }
      ]
    }
  ]
},
10: {
  title: "Node.js Backend Development",
  sections: [
    {
      name: "Node Fundamentals",
      lessons: [
        { id: "nd-1-01", title: "What is Node.js?", type: "video", content: SAMPLE_VIDEO },
        { id: "nd-1-02", title: "Event Loop", type: "text", content: "How async works" },
        { id: "nd-1-03", title: "Modules (CommonJS / ES6)", type: "video", content: SAMPLE_VIDEO },
        { id: "nd-1-04", title: "NPM & Dependencies", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Express.js",
      lessons: [
        { id: "nd-2-01", title: "Routing Basics", type: "video", content: SAMPLE_VIDEO },
        { id: "nd-2-02", title: "Middleware", type: "text", content: "req,res,next" },
        { id: "nd-2-03", title: "Error Handling", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Databases",
      lessons: [
        { id: "nd-3-01", title: "MongoDB & Mongoose", type: "video", content: SAMPLE_VIDEO },
        { id: "nd-3-02", title: "Schema & Models", type: "text", content: "CRUD operations" },
        { id: "nd-3-03", title: "Indexes & Aggregations", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Authentication",
      lessons: [
        { id: "nd-4-01", title: "JWT Auth", type: "video", content: SAMPLE_VIDEO },
        { id: "nd-4-02", title: "Password Hashing", type: "text", content: "bcrypt" },
        { id: "nd-4-03", title: "Role-Based Access", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "nd-final",
          title: "Node.js Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "Node uses:", options: ["V8", "JVM"], answer: 0 },
            { q: "Express is a:", options: ["Framework", "Database"], answer: 0 },
            { q: "Middleware has:", options: ["req,res,next", "get,post"], answer: 0 },
            { q: "MongoDB stores:", options: ["Documents", "Tables"], answer: 0 },
            // Add 11 more similar MCQs…
          ]
        }
      ]
    }
  ]
},
11: {
  title: "Android App Development",
  sections: [
    {
      name: "Introduction to Android",
      lessons: [
        { id: "an-1-01", title: "What is Android?", type: "video", content: SAMPLE_VIDEO },
        { id: "an-1-02", title: "Android Versions & Architecture", type: "text", content: "Dalvik, ART runtime, framework" },
        { id: "an-1-03", title: "Install Android Studio", type: "video", content: SAMPLE_VIDEO },
        { id: "an-1-04", title: "Create Your First Project", type: "pdf", content: SAMPLE_PDF },
        { id: "an-1-05", title: "Project Structure Explained", type: "text", content: "src, manifests, resources..." },
        {
          id: "an-1-q",
          title: "Quiz: Basics",
          type: "quiz",
          questions: [
            { q: "Android apps are written in:", options: ["Java/Kotlin", "Swift"], answer: 0 },
            { q: "Android Studio is:", options: ["IDE", "Browser"], answer: 0 }
          ]
        }
      ]
    },

    {
      name: "UI & Layouts",
      lessons: [
        { id: "an-2-01", title: "XML Layout Basics", type: "video", content: SAMPLE_VIDEO },
        { id: "an-2-02", title: "ConstraintLayout", type: "text", content: "constraints, guidelines..." },
        { id: "an-2-03", title: "RecyclerView", type: "video", content: SAMPLE_VIDEO },
        { id: "an-2-04", title: "CardView", type: "pdf", content: SAMPLE_PDF },
        { id: "an-2-05", title: "Material Design Components", type: "text", content: "Buttons, TextFields, FAB..." }
      ]
    },

    {
      name: "Activities & Navigation",
      lessons: [
        { id: "an-3-01", title: "Activity Lifecycle", type: "video", content: SAMPLE_VIDEO },
        { id: "an-3-02", title: "Intent & Passing Data", type: "text", content: "putExtra, getIntent" },
        { id: "an-3-03", title: "Fragments Basics", type: "video", content: SAMPLE_VIDEO },
        { id: "an-3-04", title: "Navigation Component", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Backend & APIs",
      lessons: [
        { id: "an-4-01", title: "REST APIs with Retrofit", type: "video", content: SAMPLE_VIDEO },
        { id: "an-4-02", title: "JSON Parsing", type: "text", content: "Gson, Moshi..." },
        { id: "an-4-03", title: "Firebase Integration", type: "video", content: SAMPLE_VIDEO },
        { id: "an-4-04", title: "Authentication", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "an-final",
          title: "Android Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "Main UI file in Android?", options: ["XML", "HTML"], answer: 0 },
            { q: "Used for lists?", options: ["RecyclerView", "GridView"], answer: 0 },
            { q: "Intent passes:", options: ["Data", "CSS"], answer: 0 },
            // Add 12 more similar questions…
          ]
        }
      ]
    }
  ]
},

12: {
  title: "iOS Swift Development",
  sections: [
    {
      name: "Swift & Xcode Basics",
      lessons: [
        { id: "io-1-01", title: "Introduction to Swift", type: "video", content: SAMPLE_VIDEO },
        { id: "io-1-02", title: "Variables & Optionals", type: "text", content: "var, let, ?" },
        { id: "io-1-03", title: "Xcode Interface", type: "video", content: SAMPLE_VIDEO },
        { id: "io-1-04", title: "Swift Playground", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "UI & Storyboards",
      lessons: [
        { id: "io-2-01", title: "Storyboards & Constraints", type: "video", content: SAMPLE_VIDEO },
        { id: "io-2-02", title: "UIKit Components", type: "text", content: "UILabel, UITableView, Buttons" },
        { id: "io-2-03", title: "AutoLayout", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Navigation",
      lessons: [
        { id: "io-3-01", title: "Navigation Controller", type: "video", content: SAMPLE_VIDEO },
        { id: "io-3-02", title: "Segues & Passing Data", type: "text", content: "prepare(for segue)" }
      ]
    },

    {
      name: "API & SwiftUI Intro",
      lessons: [
        { id: "io-4-01", title: "API Calls with URLSession", type: "video", content: SAMPLE_VIDEO },
        { id: "io-4-02", title: "SwiftUI Overview", type: "text", content: "State, Bindings" }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "io-final",
          title: "iOS Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "Swift optional indicates:", options: ["Nil-able", "Integer"], answer: 0 },
            { q: "UI framework for iOS:", options: ["UIKit", "Material"], answer: 0 },
            // Add 10+ similar questions…
          ]
        }
      ]
    }
  ]
},
13: {
  title: "AWS Cloud Fundamentals",
  sections: [
    {
      name: "Cloud Basics",
      lessons: [
        { id: "aw-1-01", title: "What is Cloud Computing?", type: "video", content: SAMPLE_VIDEO },
        { id: "aw-1-02", title: "IaaS / PaaS / SaaS", type: "text", content: "service models" },
        { id: "aw-1-03", title: "Regions & Availability Zones", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Compute Services",
      lessons: [
        { id: "aw-2-01", title: "EC2 Instances", type: "video", content: SAMPLE_VIDEO },
        { id: "aw-2-02", title: "Elastic Load Balancer", type: "text", content: "high availability" },
        { id: "aw-2-03", title: "Auto Scaling", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Storage Services",
      lessons: [
        { id: "aw-3-01", title: "S3 Buckets", type: "video", content: SAMPLE_VIDEO },
        { id: "aw-3-02", title: "EBS vs EFS", type: "text", content: "block vs file storage" },
        { id: "aw-3-03", title: "Glacier", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Networking",
      lessons: [
        { id: "aw-4-01", title: "VPC Basics", type: "video", content: SAMPLE_VIDEO },
        { id: "aw-4-02", title: "Security Groups", type: "text", content: "inbound outbound rules" }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "aw-final",
          title: "AWS Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "EC2 provides:", options: ["Compute", "Database"], answer: 0 },
            { q: "S3 is:", options: ["Object storage", "Block storage"], answer: 0 }
            // Add 13 more MCQs…
          ]
        }
      ]
    }
  ]
},
14: {
  title: "Docker & Kubernetes",
  sections: [
    {
      name: "Container Basics",
      lessons: [
        { id: "dk-1-01", title: "What are Containers?", type: "video", content: SAMPLE_VIDEO },
        { id: "dk-1-02", title: "Docker Installation", type: "pdf", content: SAMPLE_PDF },
        { id: "dk-1-03", title: "Dockerfile", type: "text", content: "FROM, RUN, CMD" }
      ]
    },

    {
      name: "Docker Commands",
      lessons: [
        { id: "dk-2-01", title: "docker build", type: "video", content: SAMPLE_VIDEO },
        { id: "dk-2-02", title: "docker run", type: "text", content: "detached mode, ports" },
        { id: "dk-2-03", title: "docker-compose", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Kubernetes Basics",
      lessons: [
        { id: "dk-3-01", title: "What is Kubernetes?", type: "video", content: SAMPLE_VIDEO },
        { id: "dk-3-02", title: "K8s Architecture", type: "text", content: "master node, worker node" },
        { id: "dk-3-03", title: "Deployments", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Advanced K8s",
      lessons: [
        { id: "dk-4-01", title: "Services", type: "video", content: SAMPLE_VIDEO },
        { id: "dk-4-02", title: "ConfigMaps & Secrets", type: "text", content: "separate config" }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "dk-final",
          title: "Docker & Kubernetes Final",
          type: "quiz",
          final: true,
          questions: [
            { q: "Image is created using:", options: ["Dockerfile", "JSX"], answer: 0 },
            { q: "K8s master controls:", options: ["Cluster", "Browser"], answer: 0 }
            // Add 13+ MCQs
          ]
        }
      ]
    }
  ]
},
15: {
  title: "UI/UX Design Principles",
  sections: [
    {
      name: "UX Foundations",
      lessons: [
        { id: "ux-1-01", title: "What is UX?", type: "video", content: SAMPLE_VIDEO },
        { id: "ux-1-02", title: "User Research", type: "text", content: "surveys, personas" },
        { id: "ux-1-03", title: "Empathy Maps", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "UI Basics",
      lessons: [
        { id: "ux-2-01", title: "Color Theory", type: "video", content: SAMPLE_VIDEO },
        { id: "ux-2-02", title: "Typography", type: "text", content: "font pairing" },
        { id: "ux-2-03", title: "Layouts & Grids", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Prototyping",
      lessons: [
        { id: "ux-3-01", title: "Wireframes", type: "video", content: SAMPLE_VIDEO },
        { id: "ux-3-02", title: "Figma Basics", type: "text", content: "components, constraints" }
      ]
    },

    {
      name: "Usability",
      lessons: [
        { id: "ux-4-01", title: "Heuristic Evaluation", type: "video", content: SAMPLE_VIDEO },
        { id: "ux-4-02", title: "Accessibility", type: "text", content: "WCAG guidelines" }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "ux-final",
          title: "UI/UX Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "UI stands for:", options: ["User Interface", "Universal Input"], answer: 0 },
            { q: "UX focuses on:", options: ["User experience", "Only colors"], answer: 0 }
            // Add 12+ MCQs
          ]
        }
      ]
    }
  ]
},

16: {
  title: "Networking Essentials",
  sections: [
    {
      name: "Networking Basics",
      lessons: [
        { id: "nt-1-01", title: "What is Networking?", type: "video", content: SAMPLE_VIDEO },
        { id: "nt-1-02", title: "Types of Networks", type: "text", content: "LAN, WAN, PAN, MAN" },
        { id: "nt-1-03", title: "Network Devices", type: "video", content: SAMPLE_VIDEO },
        { id: "nt-1-04", title: "MAC & IP Addressing", type: "pdf", content: SAMPLE_PDF },
        { id: "nt-1-05", title: "Ports & Protocols", type: "text", content: "HTTP, FTP, SMTP, SSH" },
        {
          id: "nt-1-q",
          title: "Quiz: Basics",
          type: "quiz",
          questions: [
            { q: "LAN stands for:", options: ["Local Area Network", "Limited Access Network"], answer: 0 },
            { q: "IP address identifies:", options: ["Devices", "Cables"], answer: 0 }
          ]
        }
      ]
    },

    {
      name: "OSI & TCP/IP Models",
      lessons: [
        { id: "nt-2-01", title: "7 Layers of OSI Model", type: "video", content: SAMPLE_VIDEO },
        { id: "nt-2-02", title: "Transport Layer Protocols", type: "text", content: "TCP vs UDP" },
        { id: "nt-2-03", title: "Application Layer", type: "pdf", content: SAMPLE_PDF },
        { id: "nt-2-04", title: "Encapsulation", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Routing & Switching",
      lessons: [
        { id: "nt-3-01", title: "Switching Basics", type: "video", content: SAMPLE_VIDEO },
        { id: "nt-3-02", title: "Routing Basics", type: "text", content: "Static vs Dynamic" },
        { id: "nt-3-03", title: "Routing Protocols", type: "pdf", content: SAMPLE_PDF },
        { id: "nt-3-04", title: "VLANs", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Network Security",
      lessons: [
        { id: "nt-4-01", title: "Firewalls", type: "video", content: SAMPLE_VIDEO },
        { id: "nt-4-02", title: "IDS & IPS", type: "text", content: "intrusion detection" },
        { id: "nt-4-03", title: "Secure Network Design", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "nt-final",
          title: "Networking Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "UDP is:", options: ["Connectionless", "Connection-oriented"], answer: 0 },
            { q: "HTTP works on port:", options: ["80", "21"], answer: 0 },
            { q: "Switch works on:", options: ["Layer 2", "Layer 7"], answer: 0 },
            { q: "Router uses:", options: ["IP address", "MAC address"], answer: 0 },
            // Add 12+ more…
          ]
        }
      ]
    }
  ]
},
17: {
  title: "Operating Systems Concepts",
  sections: [
    {
      name: "Introduction to OS",
      lessons: [
        { id: "os-1-01", title: "What is an Operating System?", type: "video", content: SAMPLE_VIDEO },
        { id: "os-1-02", title: "Types of OS", type: "text", content: "Batch, Time-sharing, Distributed" },
        { id: "os-1-03", title: "System Calls", type: "pdf", content: SAMPLE_PDF },
        { id: "os-1-04", title: "OS Structure", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Processes & Threads",
      lessons: [
        { id: "os-2-01", title: "Process Lifecycle", type: "video", content: SAMPLE_VIDEO },
        { id: "os-2-02", title: "Threads & Multithreading", type: "text", content: "Context switching" },
        { id: "os-2-03", title: "Process Scheduling", type: "pdf", content: SAMPLE_PDF },
        { id: "os-2-04", title: "Deadlocks", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Memory Management",
      lessons: [
        { id: "os-3-01", title: "Paging & Segmentation", type: "video", content: SAMPLE_VIDEO },
        { id: "os-3-02", title: "Virtual Memory", type: "text", content: "demand paging" },
        { id: "os-3-03", title: "Page Replacement Algorithms", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "File Systems",
      lessons: [
        { id: "os-4-01", title: "File Structure", type: "video", content: SAMPLE_VIDEO },
        { id: "os-4-02", title: "Disk Scheduling", type: "text", content: "FCFS, SSTF" }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "os-final",
          title: "Operating Systems Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "A process is:", options: ["Program in execution", "Stored file"], answer: 0 },
            { q: "LRU is:", options: ["Page replacement algorithm", "Router protocol"], answer: 0 },
            { q: "Deadlock needs:", options: ["Mutual exclusion", "HTML"], answer: 0 },
            // Add 12+ MCQs…
          ]
        }
      ]
    }
  ]
},
18: {
  title: "C Programming Masterclass",
  sections: [
    {
      name: "C Programming Basics",
      lessons: [
        { id: "c-1-01", title: "History of C", type: "video", content: SAMPLE_VIDEO },
        { id: "c-1-02", title: "Variables & Data Types", type: "text", content: "int, float, char" },
        { id: "c-1-03", title: "Operators", type: "pdf", content: SAMPLE_PDF },
        { id: "c-1-04", title: "Input/Output", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Control Statements",
      lessons: [
        { id: "c-2-01", title: "if/else", type: "video", content: SAMPLE_VIDEO },
        { id: "c-2-02", title: "Switch Case", type: "text", content: "constant expressions" },
        { id: "c-2-03", title: "Loops", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Functions & Arrays",
      lessons: [
        { id: "c-3-01", title: "User Defined Functions", type: "video", content: SAMPLE_VIDEO },
        { id: "c-3-02", title: "1D & 2D Arrays", type: "text", content: "matrix examples" },
        { id: "c-3-03", title: "String Handling", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Pointers & Structures",
      lessons: [
        { id: "c-4-01", title: "Pointer Basics", type: "video", content: SAMPLE_VIDEO },
        { id: "c-4-02", title: "Dynamic Memory Allocation", type: "text", content: "malloc, free" },
        { id: "c-4-03", title: "Structures & Unions", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "c-final",
          title: "C Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "C was developed by:", options: ["Dennis Ritchie", "James Gosling"], answer: 0 },
            { q: "sizeof(int) on most systems:", options: ["4 bytes", "2 bytes"], answer: 0 },
            { q: "Pointer stores:", options: ["Address", "Value"], answer: 0 },
            // Add 12+ MCQs…
          ]
        }
      ]
    }
  ]
},
19: {
  title: "Artificial Intelligence Concepts",
  sections: [
    {
      name: "Introduction to AI",
      lessons: [
        { id: "ai-1-01", title: "What is AI?", type: "video", content: SAMPLE_VIDEO },
        { id: "ai-1-02", title: "History of AI", type: "text", content: "AI winters, evolution" },
        { id: "ai-1-03", title: "Intelligent Agents", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Problem Solving",
      lessons: [
        { id: "ai-2-01", title: "State Space Search", type: "video", content: SAMPLE_VIDEO },
        { id: "ai-2-02", title: "Uninformed Search", type: "text", content: "BFS, DFS" },
        { id: "ai-2-03", title: "Informed Search", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Knowledge Representation",
      lessons: [
        { id: "ai-3-01", title: "Propositional Logic", type: "video", content: SAMPLE_VIDEO },
        { id: "ai-3-02", title: "Rule-based Systems", type: "text", content: "production rules" }
      ]
    },

    {
      name: "AI Models",
      lessons: [
        { id: "ai-4-01", title: "Neural Networks Basics", type: "video", content: SAMPLE_VIDEO },
        { id: "ai-4-02", title: "Perceptron", type: "text", content: "activation function" },
        { id: "ai-4-03", title: "Learning Algorithms", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "ai-final",
          title: "AI Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "AI stands for:", options: ["Artificial Intelligence", "Algorithmic Integration"], answer: 0 },
            { q: "DFS uses:", options: ["Stack", "Queue"], answer: 0 },
            { q: "Perceptron is:", options: ["Binary classifier", "Sorting algorithm"], answer: 0 },
            // Add 12+ MCQs…
          ]
        }
      ]
    }
  ]
},
20: {
  title: "SQL for Data Analysis",
  sections: [
    {
      name: "SQL Basics",
      lessons: [
        { id: "sql-1-01", title: "What is SQL?", type: "video", content: SAMPLE_VIDEO },
        { id: "sql-1-02", title: "DDL, DML, DQL", type: "text", content: "create, insert, select..." },
        { id: "sql-1-03", title: "SELECT Queries", type: "pdf", content: SAMPLE_PDF },
        { id: "sql-1-04", title: "WHERE Filtering", type: "video", content: SAMPLE_VIDEO }
      ]
    },

    {
      name: "Joins",
      lessons: [
        { id: "sql-2-01", title: "Inner Join", type: "video", content: SAMPLE_VIDEO },
        { id: "sql-2-02", title: "Left Join", type: "text", content: "matching rows" },
        { id: "sql-2-03", title: "Right & Full Joins", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Aggregations",
      lessons: [
        { id: "sql-3-01", title: "GROUP BY", type: "video", content: SAMPLE_VIDEO },
        { id: "sql-3-02", title: "COUNT, SUM, AVG", type: "text", content: "aggregate functions" },
        { id: "sql-3-03", title: "HAVING clause", type: "pdf", content: SAMPLE_PDF }
      ]
    },

    {
      name: "Advanced SQL",
      lessons: [
        { id: "sql-4-01", title: "Window Functions", type: "video", content: SAMPLE_VIDEO },
        { id: "sql-4-02", title: "Subqueries", type: "text", content: "nested queries" }
      ]
    },

    {
      name: "Final Exam",
      lessons: [
        {
          id: "sql-final",
          title: "SQL Final Exam",
          type: "quiz",
          final: true,
          questions: [
            { q: "SELECT retrieves:", options: ["Data", "Tables"], answer: 0 },
            { q: "GROUP BY groups:", options: ["Rows", "Columns"], answer: 0 },
            { q: "Inner join returns:", options: ["Matched rows", "All rows"], answer: 0 },
            // Add 12+ MCQs…
          ]
        }
      ]
    }
  ]
},

};

