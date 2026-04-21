

import { useParams, Link } from "react-router-dom";

export default function CourseDetail() {
  const { id } = useParams();

  // ⭐ FULL DATASET — 20 courses with details
  const courses = [
    {
      id: 1,
      title: "Introduction to Python",
      category: "Programming",
      difficulty: "Beginner",
      instructor: "John Doe",
      thumbnail:
        "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
      description:
        "Learn Python from scratch with hands-on exercises and real-world examples.",
      learn: [
        "Fundamentals of Python",
        "Data types and variables",
        "Control flow and loops",
        "Functions and modules",
      ],
      requirements: ["No prior programming needed"],
      syllabus: [
        { section: "Getting Started", lessons: ["Setup", "Hello World"] },
        { section: "Basics", lessons: ["Variables", "Loops", "Conditions"] },
      ],
    },

    {
      id: 2,
      title: "Web Development Basics",
      category: "Web Development",
      difficulty: "Beginner",
      instructor: "Emily Smith",
      thumbnail:
        "https://img.freepik.com/free-vector/web-development-concept-illustration_114360-4294.jpg",
      description:
        "Learn HTML, CSS and JavaScript essentials to build your first website.",
      learn: ["HTML structure", "CSS styling", "Basic JavaScript"],
      requirements: ["Laptop with internet"],
      syllabus: [
        { section: "HTML", lessons: ["Tags", "Tables", "Forms"] },
        { section: "CSS", lessons: ["Flexbox", "Grid"] },
      ],
    },

    {
      id: 3,
      title: "Advanced JavaScript",
      category: "Programming",
      difficulty: "Advanced",
      instructor: "Michael Brown",
      thumbnail:
        "https://img.freepik.com/free-vector/javascript-frameworks-concept-illustration_114360-7396.jpg",
      description:
        "Master advanced JavaScript concepts including async programming, closures, and ES6+. ",
      learn: ["Promises", "Async/Await", "Closures", "Modules"],
      requirements: ["Basic JavaScript knowledge"],
      syllabus: [
        { section: "ES6+", lessons: ["Let/Const", "Arrow Functions"] },
        { section: "Async JS", lessons: ["Promises", "Async/Await"] },
      ],
    },

    {
      id: 4,
      title: "Database Management Systems",
      category: "Database",
      difficulty: "Intermediate",
      instructor: "Alice Johnson",
      thumbnail:
        "https://img.freepik.com/free-vector/database-storage-concept-illustration_114360-1633.jpg",
      description:
        "Learn SQL, relational databases, normalization, indexing and query optimization.",
      learn: ["SQL Queries", "Joins", "Normalization", "Transactions"],
      requirements: ["Basic computer knowledge"],
      syllabus: [
        { section: "SQL Basics", lessons: ["SELECT", "WHERE", "ORDER BY"] },
        { section: "Advanced SQL", lessons: ["JOINs", "Functions"] },
      ],
    },

    {
      id: 5,
      title: "HTML & CSS Mastery",
      category: "Web Development",
      difficulty: "Beginner",
      instructor: "Sarah Williams",
      thumbnail:
        "https://img.freepik.com/free-vector/coding-concept-illustration_114360-5921.jpg",
      description:
        "Master the fundamentals of HTML and CSS to create responsive websites.",
      learn: ["HTML Layouts", "CSS Styling", "Responsive Design"],
      requirements: ["No prerequisites"],
      syllabus: [
        { section: "HTML", lessons: ["Divs", "Forms", "Media"] },
        { section: "CSS", lessons: ["Flexbox", "Animations"] },
      ],
    },

    {
      id: 6,
      title: "Cybersecurity Fundamentals",
      category: "Security",
      difficulty: "Intermediate",
      instructor: "Robert Lee",
      thumbnail:
        "https://img.freepik.com/free-vector/antivirus-concept-illustration_114360-1621.jpg",
      description:
        "Learn fundamentals of cybersecurity, threats, vulnerabilities, and protection strategies.",
      learn: ["Malware types", "Network security", "Password security"],
      requirements: ["Basic IT skills"],
      syllabus: [
        { section: "Security Basics", lessons: ["Threats", "Attacks"] },
        { section: "Defense", lessons: ["Firewalls", "Encryption"] },
      ],
    },

    {
      id: 7,
      title: "Machine Learning Essentials",
      category: "AI",
      difficulty: "Intermediate",
      instructor: "Sophia Martin",
      thumbnail:
        "https://img.freepik.com/free-vector/machine-learning-concept-illustration_114360-5119.jpg",
      description:
        "Learn machine learning algorithms, supervised and unsupervised learning.",
      learn: ["Regression", "Classification", "Clustering"],
      requirements: ["Basic Python"],
      syllabus: [
        { section: "ML Basics", lessons: ["Types", "Pipeline"] },
        { section: "Models", lessons: ["Regression", "SVM"] },
      ],
    },

    {
      id: 8,
      title: "Data Science with Python",
      category: "Data Science",
      difficulty: "Advanced",
      instructor: "Daniel Wilson",
      thumbnail:
        "https://img.freepik.com/free-vector/data-science-concept-illustration_114360-899.jpg",
      description:
        "Learn NumPy, Pandas, Matplotlib and statistical modeling techniques.",
      learn: ["Data cleaning", "EDA", "Visualization"],
      requirements: ["Python basics"],
      syllabus: [
        { section: "Data Prep", lessons: ["Cleaning", "Transforming"] },
        { section: "Visualization", lessons: ["Charts", "Plots"] },
      ],
    },

    {
      id: 9,
      title: "React.js Complete Guide",
      category: "Web Development",
      difficulty: "Intermediate",
      instructor: "Laura White",
      thumbnail:
        "https://img.freepik.com/free-vector/react-concept-illustration_114360-1497.jpg",
      description:
        "Learn full React including components, hooks, routing, and state management.",
      learn: ["Hooks", "Routing", "Props", "State"],
      requirements: ["Basic JS"],
      syllabus: [
        { section: "React Basics", lessons: ["Components", "Props"] },
        { section: "Advanced", lessons: ["Hooks", "Context API"] },
      ],
    },

    {
      id: 10,
      title: "Node.js Backend Development",
      category: "Programming",
      difficulty: "Intermediate",
      instructor: "Oliver Gray",
      thumbnail:
        "https://img.freepik.com/free-vector/server-concept-illustration_114360-4860.jpg",
      description:
        "Build server-side applications using Node.js, Express, MongoDB.",
      learn: ["REST APIs", "Authentication", "Express.js"],
      requirements: ["JavaScript basics"],
      syllabus: [
        { section: "Node Basics", lessons: ["Modules", "FS"] },
        { section: "Express", lessons: ["Routing", "Middleware"] },
      ],
    },

    {
      id: 11,
      title: "Android App Development",
      category: "Mobile Development",
      difficulty: "Beginner",
      instructor: "James Carter",
      thumbnail:
        "https://img.freepik.com/free-vector/mobile-app-development-illustration_52683-47931.jpg",
      description:
        "Learn Android development using Java/Kotlin and build mobile apps.",
      learn: ["Android Studio", "Layouts", "Activities"],
      requirements: ["Basic programming"],
      syllabus: [
        { section: "Setup", lessons: ["Install Studio", "First App"] },
        { section: "UI", lessons: ["Layouts", "RecyclerView"] },
      ],
    },

    {
      id: 12,
      title: "iOS Swift Development",
      category: "Mobile Development",
      difficulty: "Intermediate",
      instructor: "Henry Adams",
      thumbnail:
        "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg",
      description:
        "Learn Swift programming and build iOS applications.",
      learn: ["Swift syntax", "UIKit", "Navigation"],
      requirements: ["Mac required"],
      syllabus: [
        { section: "Swift", lessons: ["Variables", "Functions"] },
        { section: "iOS UI", lessons: ["UIKit", "AutoLayout"] },
      ],
    },

    {
      id: 13,
      title: "AWS Cloud Fundamentals",
      category: "Cloud",
      difficulty: "Beginner",
      instructor: "Chris Walker",
      thumbnail:
        "https://img.freepik.com/free-vector/cloud-computing-concept-illustration_114360-4325.jpg",
      description:
        "Learn cloud basics with AWS services such as EC2, S3, IAM.",
      learn: ["Cloud basics", "Compute", "Storage"],
      requirements: ["Basic IT"],
      syllabus: [
        { section: "Cloud Basics", lessons: ["IaaS", "PaaS", "SaaS"] },
        { section: "AWS Services", lessons: ["EC2", "S3"] },
      ],
    },

    {
      id: 14,
      title: "Docker & Kubernetes",
      category: "DevOps",
      difficulty: "Advanced",
      instructor: "David King",
      thumbnail:
        "https://img.freepik.com/free-vector/devops-concept-illustration_114360-3995.jpg",
      description:
        "Learn Docker containerization and Kubernetes orchestration.",
      learn: ["Containers", "Dockerfiles", "K8s Pods"],
      requirements: ["Linux basics"],
      syllabus: [
        { section: "Docker", lessons: ["Images", "Containers"] },
        { section: "K8s", lessons: ["Pods", "Deployments"] },
      ],
    },

    {
      id: 15,
      title: "UI/UX Design Principles",
      category: "Design",
      difficulty: "Beginner",
      instructor: "Emma Wright",
      thumbnail:
        "https://img.freepik.com/free-vector/user-experience-concept-illustration_114360-5136.jpg",
      description:
        "Learn design fundamentals, wireframing, prototyping and usability concepts.",
      learn: ["UX research", "Wireframes", "Prototyping"],
      requirements: ["No design experience needed"],
      syllabus: [
        { section: "Basics", lessons: ["UX vs UI", "Research"] },
        { section: "Design", lessons: ["Wireframes", "Prototypes"] },
      ],
    },

    {
      id: 16,
      title: "Networking Essentials",
      category: "Networking",
      difficulty: "Intermediate",
      instructor: "Richard Scott",
      thumbnail:
        "https://img.freepik.com/free-vector/network-engineer-concept-illustration_114360-2199.jpg",
      description:
        "Learn fundamentals of computer networks, protocols and security.",
      learn: ["TCP/IP", "OSI model", "Routing"],
      requirements: ["Basic IT"],
      syllabus: [
        { section: "Basics", lessons: ["LAN/WAN", "Switching"] },
        { section: "Protocols", lessons: ["TCP/IP", "HTTP"] },
      ],
    },

    {
      id: 17,
      title: "Operating Systems Concepts",
      category: "Computer Science",
      difficulty: "Intermediate",
      instructor: "Paul Harris",
      thumbnail:
        "https://img.freepik.com/free-vector/operating-system-concept-illustration_114360-4965.jpg",
      description:
        "Learn processes, threads, memory management and scheduling algorithms.",
      learn: ["Processes", "Threads", "Scheduling"],
      requirements: ["Basic CS knowledge"],
      syllabus: [
        { section: "Processes", lessons: ["Fork", "Threads"] },
        { section: "Memory", lessons: ["Paging", "Segmentation"] },
      ],
    },

    {
      id: 18,
      title: "C Programming Masterclass",
      category: "Programming",
      difficulty: "Beginner",
      instructor: "Claire Young",
      thumbnail:
        "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1444.jpg",
      description:
        "Learn the fundamentals of C programming including loops, arrays, functions.",
      learn: ["Pointers", "Memory", "Structures"],
      requirements: ["No prerequisites"],
      syllabus: [
        { section: "Basics", lessons: ["Variables", "Loops"] },
        { section: "Advanced", lessons: ["Pointers", "Structs"] },
      ],
    },

    {
      id: 19,
      title: "Artificial Intelligence Concepts",
      category: "AI",
      difficulty: "Advanced",
      instructor: "Nathan Turner",
      thumbnail:
        "https://img.freepik.com/free-vector/artificial-intelligence-concept-illustration_114360-1103.jpg",
      description:
        "Learn AI foundations including logic, search algorithms, and neural networks.",
      learn: ["AI agents", "Search algorithms", "Neural networks"],
      requirements: ["Math basics"],
      syllabus: [
        { section: "AI Basics", lessons: ["Agents", "Rationality"] },
        { section: "ML", lessons: ["Perceptron", "NN"] },
      ],
    },

    {
      id: 20,
      title: "SQL for Data Analysis",
      category: "Database",
      difficulty: "Beginner",
      instructor: "Victoria Moore",
      thumbnail:
        "https://img.freepik.com/free-vector/sql-queries-concept-illustration_114360-5185.jpg",
      description:
        "Learn SQL queries for data analysis including joins, aggregates, and filtering.",
      learn: ["Queries", "Joins", "Aggregations"],
      requirements: ["Nothing required"],
      syllabus: [
        { section: "Basics", lessons: ["SELECT", "WHERE"] },
        { section: "Advanced", lessons: ["JOIN", "GROUP BY"] },
      ],
    },
  ];

  const course = courses.find((c) => c.id === Number(id));

  if (!course) {
    return <div className="p-10 text-center text-slate-600">Course not found.</div>;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-slate-50 to-sky-50">
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full md:w-80 rounded-2xl shadow-sm border border-slate-200"
          />

          <div>
            <h1 className="text-3xl font-semibold text-slate-800">
              {course.title}
            </h1>
            <p className="text-slate-600 mt-1">
              {course.category} • {course.difficulty}
            </p>
            <p className="text-slate-700 mt-3 font-medium">
              Instructor: {course.instructor}
            </p>

            <Link
            //   to={`/course/${course.id}`}
            to={`/enroll/${course.id}`}

              className="mt-5 inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-xl shadow transition"
            >
              Enroll Now
            </Link>
          </div>
        </div>

        {/* Description */}
        <div className="mt-10 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">📘 Course Description</h2>
          <p className="text-slate-600 mt-2">{course.description}</p>
        </div>

        {/* What You’ll Learn */}
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">🎯 What You'll Learn</h2>
          <ul className="list-disc list-inside text-slate-600 mt-3">
            {course.learn.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Requirements */}
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">📌 Requirements</h2>
          <ul className="list-disc list-inside text-slate-600 mt-3">
            {course.requirements.map((req, i) => (
              <li key={i}>{req}</li>
            ))}
          </ul>
        </div>

        {/* Syllabus */}
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">📝 Course Syllabus</h2>

          {course.syllabus.map((section, index) => (
            <div key={index} className="mt-4">
              <h3 className="font-semibold text-lg text-slate-700">
                {section.section}
              </h3>
              <ul className="list-disc list-inside text-slate-600 ml-2 mt-1">
                {section.lessons.map((lesson, i) => (
                  <li key={i}>{lesson}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

// import { useParams, Link } from "react-router-dom";

// export default function CourseDetail() {
//   const { id } = useParams();

//   // Dummy data — later will replace with backend API / DB
//   const courses = [
//     {
//       id: 1,
//       title: "Introduction to Python",
//       category: "Programming",
//       difficulty: "Beginner",
//       instructor: "John Doe",
//       thumbnail:
//         "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
//       description:
//         "Learn Python from scratch. This course covers basics to intermediate concepts with hands-on projects.",
//       learn: [
//         "Write basic to intermediate Python programs",
//         "Understand data types and control flow",
//         "Work with functions and modules",
//         "Handle files and exceptions",
//       ],
//       requirements: ["No prior programming knowledge required"],
//       syllabus: [
//         { section: "Introduction", lessons: ["Welcome", "Installing Python"] },
//         {
//           section: "Basics",
//           lessons: ["Variables", "Data Types", "Operators"],
//         },
//         {
//           section: "Intermediate",
//           lessons: ["Functions", "Modules", "File Handling"],
//         },
//       ],
//     },

//     // ---------------------
//     // ADD 19 MORE COURSES
//     // ---------------------
//     {
//       id: 2,
//       title: "Web Development Basics",
//       category: "Web Development",
//       difficulty: "Beginner",
//       instructor: "Emily Smith",
//       thumbnail:
//         "https://img.freepik.com/free-vector/web-development-concept-illustration_114360-4294.jpg",
//       description:
//         "Learn HTML, CSS, and basic JavaScript to start your web development career.",
//       learn: ["Build static websites", "Understand HTML structure", "CSS basics", "Intro to JavaScript"],
//       requirements: ["A computer with internet connection"],
//       syllabus: [
//         { section: "HTML Basics", lessons: ["Tags", "Lists", "Forms"] },
//         { section: "CSS Basics", lessons: ["Selectors", "Flexbox", "Grid"] },
//       ],
//     },

//     {
//       id: 3,
//       title: "Advanced JavaScript",
//       category: "Programming",
//       difficulty: "Advanced",
//       instructor: "Michael Brown",
//       thumbnail:
//         "https://img.freepik.com/free-vector/javascript-frameworks-concept-illustration_114360-7396.jpg",
//       description:
//         "Deep dive into advanced JavaScript concepts — closures, async programming, ES6+ and more.",
//       learn: ["Closures", "Promises", "Async/Await", "Modules", "OOP in JS"],
//       requirements: ["Basic JavaScript knowledge"],
//       syllabus: [
//         { section: "Advanced Syntax", lessons: ["Let & const", "Arrow functions"] },
//         { section: "Async JS", lessons: ["Callbacks", "Promises", "Async/Await"] },
//       ],
//     },

//     // continue with more dynamic courses later...
//   ];

//   // Find the course based on ID
//   const course = courses.find((c) => c.id === Number(id));

//   if (!course) {
//     return (
//       <div className="p-10 text-center text-slate-600">
//         Course not found.
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-linear-to-br from-blue-50 via-slate-50 to-sky-50">
//       <div className="max-w-5xl mx-auto px-4 py-10">

//         {/* Header */}
//         <div className="flex flex-col md:flex-row gap-6">
//           <img
//             src={course.thumbnail}
//             alt={course.title}
//             className="w-full md:w-80 rounded-2xl shadow-sm border border-slate-200"
//           />

//           <div>
//             <h1 className="text-3xl font-semibold text-slate-800">
//               {course.title}
//             </h1>
//             <p className="text-slate-600 mt-1">
//               {course.category} • {course.difficulty}
//             </p>
//             <p className="text-slate-700 mt-3 font-medium">
//               Instructor: {course.instructor}
//             </p>

//             {/* Enroll Button */}
//             <Link
//               to={`/course/${course.id}`}
//               className="mt-5 inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-xl shadow transition"
//             >
//               Enroll Now
//             </Link>
//           </div>
//         </div>

//         {/* Description */}
//         <div className="mt-10 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
//           <h2 className="text-xl font-semibold text-slate-800">📘 Course Description</h2>
//           <p className="text-slate-600 mt-2 leading-relaxed">{course.description}</p>
//         </div>

//         {/* What You’ll Learn */}
//         <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
//           <h2 className="text-xl font-semibold text-slate-800">🎯 What You'll Learn</h2>
//           <ul className="mt-3 list-disc list-inside text-slate-600">
//             {course.learn.map((item, index) => (
//               <li key={index} className="mb-1">{item}</li>
//             ))}
//           </ul>
//         </div>

//         {/* Requirements */}
//         <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
//           <h2 className="text-xl font-semibold text-slate-800">📌 Requirements</h2>
//           <ul className="mt-3 list-disc list-inside text-slate-600">
//             {course.requirements.map((req, index) => (
//               <li key={index}>{req}</li>
//             ))}
//           </ul>
//         </div>

//         {/* Syllabus */}
//         <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
//           <h2 className="text-xl font-semibold text-slate-800">📝 Course Syllabus</h2>
          
//           {course.syllabus.map((section, index) => (
//             <div key={index} className="mt-4">
//               <h3 className="font-semibold text-lg text-slate-700">
//                 {section.section}
//               </h3>
//               <ul className="list-disc list-inside text-slate-600 ml-2 mt-1">
//                 {section.lessons.map((lesson, i) => (
//                   <li key={i}>{lesson}</li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }
