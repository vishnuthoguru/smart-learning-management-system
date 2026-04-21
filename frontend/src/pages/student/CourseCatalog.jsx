import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function CourseCatalog() {

  const defaultCourses = [
    {
      id: 1,
      title: "Introduction to Python",
      category: "Programming",
      difficulty: "Beginner",
      instructor: "John Doe",
      thumbnail:
        "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
      description: "Learn Python programming from basics."
    },
    {
      id: 2,
      title: "Web Development Basics",
      category: "Web Development",
      difficulty: "Beginner",
      instructor: "Emily Smith",
      thumbnail:
        "https://img.freepik.com/free-vector/web-development-concept-illustration_114360-4294.jpg",
      description: "Learn HTML, CSS and JavaScript."
    },
    {
      id: 3,
      title: "Advanced JavaScript",
      category: "Programming",
      difficulty: "Advanced",
      instructor: "Michael Brown",
      thumbnail:
        "https://img.freepik.com/free-vector/javascript-frameworks-concept-illustration_114360-7396.jpg",
      description: "Master advanced JavaScript concepts."
    },
    {
      id: 4,
      title: "Database Management Systems",
      category: "Database",
      difficulty: "Intermediate",
      instructor: "Alice Johnson",
      thumbnail:
        "https://img.freepik.com/free-vector/database-storage-concept-illustration_114360-1633.jpg",
      description: "Learn SQL and database design."
    },
    {
      id: 5,
      title: "HTML & CSS Mastery",
      category: "Web Development",
      difficulty: "Beginner",
      instructor: "Sarah Williams",
      thumbnail:
        "https://img.freepik.com/free-vector/coding-concept-illustration_114360-5921.jpg",
      description: "Build responsive websites."
    },
    {
      id: 6,
      title: "Cybersecurity Fundamentals",
      category: "Security",
      difficulty: "Intermediate",
      instructor: "Robert Lee",
      thumbnail:
        "https://img.freepik.com/free-vector/antivirus-concept-illustration_114360-1621.jpg",
      description: "Understand cybersecurity basics."
    },
    {
      id: 7,
      title: "Machine Learning Essentials",
      category: "AI",
      difficulty: "Intermediate",
      instructor: "Sophia Martin",
      thumbnail:
        "https://img.freepik.com/free-vector/machine-learning-concept-illustration_114360-5119.jpg",
      description: "Learn ML algorithms."
    },
    {
      id: 8,
      title: "Data Science with Python",
      category: "Data Science",
      difficulty: "Advanced",
      instructor: "Daniel Wilson",
      thumbnail:
        "https://img.freepik.com/free-vector/data-science-concept-illustration_114360-899.jpg",
      description: "Learn data science techniques."
    },
    {
      id: 9,
      title: "React.js Complete Guide",
      category: "Web Development",
      difficulty: "Intermediate",
      instructor: "Laura White",
      thumbnail:
        "https://img.freepik.com/free-vector/react-concept-illustration_114360-1497.jpg",
      description: "Build modern web apps with React."
    },
    {
      id: 10,
      title: "Node.js Backend Development",
      category: "Programming",
      difficulty: "Intermediate",
      instructor: "Oliver Gray",
      thumbnail:
        "https://img.freepik.com/free-vector/server-concept-illustration_114360-4860.jpg",
      description: "Build APIs using Node.js."
    },
    {
      id: 11,
      title: "Android App Development",
      category: "Mobile Development",
      difficulty: "Beginner",
      instructor: "James Carter",
      thumbnail:
        "https://img.freepik.com/free-vector/mobile-app-development-illustration_52683-47931.jpg"
    },
    {
      id: 12,
      title: "iOS Swift Development",
      category: "Mobile Development",
      difficulty: "Intermediate",
      instructor: "Henry Adams",
      thumbnail:
        "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg"
    },
    {
      id: 13,
      title: "AWS Cloud Fundamentals",
      category: "Cloud",
      difficulty: "Beginner",
      instructor: "Chris Walker",
      thumbnail:
        "https://img.freepik.com/free-vector/cloud-computing-concept-illustration_114360-4325.jpg"
    },
    {
      id: 14,
      title: "Docker & Kubernetes",
      category: "DevOps",
      difficulty: "Advanced",
      instructor: "David King",
      thumbnail:
        "https://img.freepik.com/free-vector/devops-concept-illustration_114360-3995.jpg"
    },
    {
      id: 15,
      title: "UI/UX Design Principles",
      category: "Design",
      difficulty: "Beginner",
      instructor: "Emma Wright",
      thumbnail:
        "https://img.freepik.com/free-vector/user-experience-concept-illustration_114360-5136.jpg"
    },
    {
      id: 16,
      title: "Networking Essentials",
      category: "Networking",
      difficulty: "Intermediate",
      instructor: "Richard Scott",
      thumbnail:
        "https://img.freepik.com/free-vector/network-engineer-concept-illustration_114360-2199.jpg"
    },
    {
      id: 17,
      title: "Operating Systems Concepts",
      category: "Computer Science",
      difficulty: "Intermediate",
      instructor: "Paul Harris",
      thumbnail:
        "https://img.freepik.com/free-vector/operating-system-concept-illustration_114360-4965.jpg"
    },
    {
      id: 18,
      title: "C Programming Masterclass",
      category: "Programming",
      difficulty: "Beginner",
      instructor: "Claire Young",
      thumbnail:
        "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1444.jpg"
    },
    {
      id: 19,
      title: "Artificial Intelligence Concepts",
      category: "AI",
      difficulty: "Advanced",
      instructor: "Nathan Turner",
      thumbnail:
        "https://img.freepik.com/free-vector/artificial-intelligence-concept-illustration_114360-1103.jpg"
    },
    {
      id: 20,
      title: "SQL for Data Analysis",
      category: "Database",
      difficulty: "Beginner",
      instructor: "Victoria Moore",
      thumbnail:
        "https://img.freepik.com/free-vector/sql-queries-concept-illustration_114360-5185.jpg"
    }
  ];

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    const storedCourses =
      JSON.parse(localStorage.getItem("all_courses")) || [];

    if (storedCourses.length === 0) {
      localStorage.setItem("all_courses", JSON.stringify(defaultCourses));
      setCourses(defaultCourses);
    } else {
      setCourses(storedCourses);
    }

  }, []);

  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">

      <h1 className="text-3xl font-semibold mb-6">Browse Courses</h1>

      <input
        className="border p-2 mb-6 w-full"
        placeholder="Search course"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-3 gap-6">

        {filteredCourses.map((course) => (

          <div key={course.id} className="bg-white p-4 rounded shadow">

            <img
              src={course.thumbnail}
              className="w-full h-40 object-cover rounded"
            />

            <h3 className="mt-3 font-semibold">{course.title}</h3>

            <p className="text-sm text-gray-500">
              {course.category} • {course.difficulty}
            </p>

            <p className="text-sm">Instructor: {course.instructor}</p>

            <Link
              to={`/course-details/${course.id}`}
              className="block mt-3 bg-blue-500 text-white text-center py-2 rounded"
            >
              View Details
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}
// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// export default function CourseCatalog() {

//   const courses = [
//     {
//       id: 1,
//       title: "Introduction to Python",
//       category: "Programming",
//       difficulty: "Beginner",
//       instructor: "John Doe",
//       thumbnail:
//         "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
//     },
//     {
//       id: 2,
//       title: "Web Development Basics",
//       category: "Web Development",
//       difficulty: "Beginner",
//       instructor: "Emily Smith",
//       thumbnail:
//         "https://img.freepik.com/free-vector/web-development-concept-illustration_114360-4294.jpg",
//     },
//     {
//       id: 3,
//       title: "Advanced JavaScript",
//       category: "Programming",
//       difficulty: "Advanced",
//       instructor: "Michael Brown",
//       thumbnail:
//         "https://img.freepik.com/free-vector/javascript-frameworks-concept-illustration_114360-7396.jpg",
//     },
//     {
//       id: 4,
//       title: "Database Management Systems",
//       category: "Database",
//       difficulty: "Intermediate",
//       instructor: "Alice Johnson",
//       thumbnail:
//         "https://img.freepik.com/free-vector/database-storage-concept-illustration_114360-1633.jpg",
//     },
//     {
//       id: 5,
//       title: "HTML & CSS Mastery",
//       category: "Web Development",
//       difficulty: "Beginner",
//       instructor: "Sarah Williams",
//       thumbnail:
//         "https://img.freepik.com/free-vector/coding-concept-illustration_114360-5921.jpg",
//     },
//     {
//       id: 6,
//       title: "Cybersecurity Fundamentals",
//       category: "Security",
//       difficulty: "Intermediate",
//       instructor: "Robert Lee",
//       thumbnail:
//         "https://img.freepik.com/free-vector/antivirus-concept-illustration_114360-1621.jpg",
//     },
//     {
//       id: 7,
//       title: "Machine Learning Essentials",
//       category: "AI",
//       difficulty: "Intermediate",
//       instructor: "Sophia Martin",
//       thumbnail:
//         "https://img.freepik.com/free-vector/machine-learning-concept-illustration_114360-5119.jpg",
//     },
//     {
//       id: 8,
//       title: "Data Science with Python",
//       category: "Data Science",
//       difficulty: "Advanced",
//       instructor: "Daniel Wilson",
//       thumbnail:
//         "https://img.freepik.com/free-vector/data-science-concept-illustration_114360-899.jpg",
//     },
//     {
//       id: 9,
//       title: "React.js Complete Guide",
//       category: "Web Development",
//       difficulty: "Intermediate",
//       instructor: "Laura White",
//       thumbnail:
//         "https://img.freepik.com/free-vector/react-concept-illustration_114360-1497.jpg",
//     },
//     {
//       id: 10,
//       title: "Node.js Backend Development",
//       category: "Programming",
//       difficulty: "Intermediate",
//       instructor: "Oliver Gray",
//       thumbnail:
//         "https://img.freepik.com/free-vector/server-concept-illustration_114360-4860.jpg",
//     },
//     {
//       id: 11,
//       title: "Android App Development",
//       category: "Mobile Development",
//       difficulty: "Beginner",
//       instructor: "James Carter",
//       thumbnail:
//         "https://img.freepik.com/free-vector/mobile-app-development-illustration_52683-47931.jpg",
//     },
//     {
//       id: 12,
//       title: "iOS Swift Development",
//       category: "Mobile Development",
//       difficulty: "Intermediate",
//       instructor: "Henry Adams",
//       thumbnail:
//         "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg",
//     },
//     {
//       id: 13,
//       title: "AWS Cloud Fundamentals",
//       category: "Cloud",
//       difficulty: "Beginner",
//       instructor: "Chris Walker",
//       thumbnail:
//         "https://img.freepik.com/free-vector/cloud-computing-concept-illustration_114360-4325.jpg",
//     },
//     {
//       id: 14,
//       title: "Docker & Kubernetes",
//       category: "DevOps",
//       difficulty: "Advanced",
//       instructor: "David King",
//       thumbnail:
//         "https://img.freepik.com/free-vector/devops-concept-illustration_114360-3995.jpg",
//     },
//     {
//       id: 15,
//       title: "UI/UX Design Principles",
//       category: "Design",
//       difficulty: "Beginner",
//       instructor: "Emma Wright",
//       thumbnail:
//         "https://img.freepik.com/free-vector/user-experience-concept-illustration_114360-5136.jpg",
//     },
//     {
//       id: 16,
//       title: "Networking Essentials",
//       category: "Networking",
//       difficulty: "Intermediate",
//       instructor: "Richard Scott",
//       thumbnail:
//         "https://img.freepik.com/free-vector/network-engineer-concept-illustration_114360-2199.jpg",
//     },
//     {
//       id: 17,
//       title: "Operating Systems Concepts",
//       category: "Computer Science",
//       difficulty: "Intermediate",
//       instructor: "Paul Harris",
//       thumbnail:
//         "https://img.freepik.com/free-vector/operating-system-concept-illustration_114360-4965.jpg",
//     },
//     {
//       id: 18,
//       title: "C Programming Masterclass",
//       category: "Programming",
//       difficulty: "Beginner",
//       instructor: "Claire Young",
//       thumbnail:
//         "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1444.jpg",
//     },
//     {
//       id: 19,
//       title: "Artificial Intelligence Concepts",
//       category: "AI",
//       difficulty: "Advanced",
//       instructor: "Nathan Turner",
//       thumbnail:
//         "https://img.freepik.com/free-vector/artificial-intelligence-concept-illustration_114360-1103.jpg",
//     },
//     {
//       id: 20,
//       title: "SQL for Data Analysis",
//       category: "Database",
//       difficulty: "Beginner",
//       instructor: "Victoria Moore",
//       thumbnail:
//         "https://img.freepik.com/free-vector/sql-queries-concept-illustration_114360-5185.jpg",
//     },
//   ];

//   useEffect(() => {
//     localStorage.setItem("all_courses", JSON.stringify(courses));
//   }, []);

//   const [search, setSearch] = useState("");

//   const filteredCourses = courses.filter((course) =>
//     course.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-linear-to-br from-blue-50 via-slate-50 to-sky-50">

//       <div className="max-w-6xl mx-auto px-4 py-10">

//         <h1 className="text-3xl font-semibold text-slate-800">
//           🔍 Browse Courses
//         </h1>

//         <p className="text-slate-600 mb-8">
//           Discover top courses and start learning today!
//         </p>

//         <input
//           type="text"
//           placeholder="Search course..."
//           className="w-full px-4 py-2 border rounded-lg mb-8"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

//           {filteredCourses.map((course) => (

//             <div
//               key={course.id}
//               className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition"
//             >

//               <img
//                 src={course.thumbnail}
//                 alt={course.title}
//                 className="w-full h-40 object-cover"
//               />

//               <div className="p-5">

//                 <h3 className="text-lg font-semibold text-slate-800">
//                   {course.title}
//                 </h3>

//                 <p className="text-sm text-slate-500">
//                   {course.category} • {course.difficulty}
//                 </p>

//                 <p className="text-sm text-slate-500">
//                   Instructor: {course.instructor}
//                 </p>

//                 <Link
//                   to={`/course-details/${course.id}`}
//                   className="mt-4 block text-center bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
//                 >
//                   View Details →
//                 </Link>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//     </div>
//   );
// }

// import { useState } from "react";
// import { Link } from "react-router-dom";



// export default function CourseCatalog() {
//   // ⭐ 20 Courses Dataset
//   // const courses = [
//   //   {
//   //     id: 1,
//   //     title: "Introduction to Python",
//   //     category: "Programming",
//   //     difficulty: "Beginner",
//   //     instructor: "John Doe",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
//   //   },
//   //   {
//   //     id: 2,
//   //     title: "Web Development Basics",
//   //     category: "Web Development",
//   //     difficulty: "Beginner",
//   //     instructor: "Emily Smith",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/web-development-concept-illustration_114360-4294.jpg",
//   //   },
//   //   {
//   //     id: 3,
//   //     title: "Advanced JavaScript",
//   //     category: "Programming",
//   //     difficulty: "Advanced",
//   //     instructor: "Michael Brown",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/javascript-frameworks-concept-illustration_114360-7396.jpg",
//   //   },
//   //   {
//   //     id: 4,
//   //     title: "Database Management Systems",
//   //     category: "Database",
//   //     difficulty: "Intermediate",
//   //     instructor: "Alice Johnson",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/database-storage-concept-illustration_114360-1633.jpg",
//   //   },
//   //   {
//   //     id: 5,
//   //     title: "HTML & CSS Mastery",
//   //     category: "Web Development",
//   //     difficulty: "Beginner",
//   //     instructor: "Sarah Williams",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/coding-concept-illustration_114360-5921.jpg",
//   //   },
//   //   {
//   //     id: 6,
//   //     title: "Cybersecurity Fundamentals",
//   //     category: "Security",
//   //     difficulty: "Intermediate",
//   //     instructor: "Robert Lee",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/antivirus-concept-illustration_114360-1621.jpg",
//   //   },
//   //   {
//   //     id: 7,
//   //     title: "Machine Learning Essentials",
//   //     category: "AI",
//   //     difficulty: "Intermediate",
//   //     instructor: "Sophia Martin",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/machine-learning-concept-illustration_114360-5119.jpg",
//   //   },
//   //   {
//   //     id: 8,
//   //     title: "Data Science with Python",
//   //     category: "Data Science",
//   //     difficulty: "Advanced",
//   //     instructor: "Daniel Wilson",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/data-science-concept-illustration_114360-899.jpg",
//   //   },
//   //   {
//   //     id: 9,
//   //     title: "React.js Complete Guide",
//   //     category: "Web Development",
//   //     difficulty: "Intermediate",
//   //     instructor: "Laura White",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/react-concept-illustration_114360-1497.jpg",
//   //   },
//   //   {
//   //     id: 10,
//   //     title: "Node.js Backend Development",
//   //     category: "Programming",
//   //     difficulty: "Intermediate",
//   //     instructor: "Oliver Gray",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/server-concept-illustration_114360-4860.jpg",
//   //   },
//   //   {
//   //     id: 11,
//   //     title: "Android App Development",
//   //     category: "Mobile Development",
//   //     difficulty: "Beginner",
//   //     instructor: "James Carter",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/mobile-app-development-illustration_52683-47931.jpg",
//   //   },
//   //   {
//   //     id: 12,
//   //     title: "iOS Swift Development",
//   //     category: "Mobile Development",
//   //     difficulty: "Intermediate",
//   //     instructor: "Henry Adams",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg",
//   //   },
//   //   {
//   //     id: 13,
//   //     title: "AWS Cloud Fundamentals",
//   //     category: "Cloud",
//   //     difficulty: "Beginner",
//   //     instructor: "Chris Walker",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/cloud-computing-concept-illustration_114360-4325.jpg",
//   //   },
//   //   {
//   //     id: 14,
//   //     title: "Docker & Kubernetes",
//   //     category: "DevOps",
//   //     difficulty: "Advanced",
//   //     instructor: "David King",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/devops-concept-illustration_114360-3995.jpg",
//   //   },
//   //   {
//   //     id: 15,
//   //     title: "UI/UX Design Principles",
//   //     category: "Design",
//   //     difficulty: "Beginner",
//   //     instructor: "Emma Wright",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/user-experience-concept-illustration_114360-5136.jpg",
//   //   },
//   //   {
//   //     id: 16,
//   //     title: "Networking Essentials",
//   //     category: "Networking",
//   //     difficulty: "Intermediate",
//   //     instructor: "Richard Scott",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/network-engineer-concept-illustration_114360-2199.jpg",
//   //   },
//   //   {
//   //     id: 17,
//   //     title: "Operating Systems Concepts",
//   //     category: "Computer Science",
//   //     difficulty: "Intermediate",
//   //     instructor: "Paul Harris",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/operating-system-concept-illustration_114360-4965.jpg",
//   //   },
//   //   {
//   //     id: 18,
//   //     title: "C Programming Masterclass",
//   //     category: "Programming",
//   //     difficulty: "Beginner",
//   //     instructor: "Claire Young",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1444.jpg",
//   //   },
//   //   {
//   //     id: 19,
//   //     title: "Artificial Intelligence Concepts",
//   //     category: "AI",
//   //     difficulty: "Advanced",
//   //     instructor: "Nathan Turner",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/artificial-intelligence-concept-illustration_114360-1103.jpg",
//   //   },
//   //   {
//   //     id: 20,
//   //     title: "SQL for Data Analysis",
//   //     category: "Database",
//   //     difficulty: "Beginner",
//   //     instructor: "Victoria Moore",
//   //     thumbnail:
//   //       "https://img.freepik.com/free-vector/sql-queries-concept-illustration_114360-5185.jpg",
//   //   },
//   // ];
//  /* const courses =
//   JSON.parse(localStorage.getItem("all_courses")) || []; */
// //khasim changed 
// const [courses, setCourses] = useState([]);

// useEffect(() => {
//   fetch("http://localhost:5000/api/courses")
//     .then(res => res.json())
//     .then(data => setCourses(data));
// }, []);
// // khasim changed above 
//   localStorage.setItem("all_courses", JSON.stringify(courses));


//   // Filters
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [difficulty, setDifficulty] = useState("All");

//   // Filter Logic
//   const filteredCourses = courses.filter((course) => {
//     const matchesSearch =
//       course.title.toLowerCase().includes(search.toLowerCase()) ||
//       course.instructor.toLowerCase().includes(search.toLowerCase());

//     const matchesCategory = category === "All" || course.category === category;
//     const matchesDifficulty =
//       difficulty === "All" || course.difficulty === difficulty;

//     return matchesSearch && matchesCategory && matchesDifficulty;
//   });

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-sky-50">
//       <div className="max-w-6xl mx-auto px-4 py-10">
        
//         <h1 className="text-3xl font-semibold text-slate-800">
//           🔍 Browse Courses
//         </h1>
//         <p className="text-slate-600 mb-8">
//           Discover top courses and start learning today!
//         </p>

//         {/* Filters */}
//         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
//           <div className="grid gap-4 md:grid-cols-3">

//             {/* Search */}
//             <div>
//               <label className="block text-sm text-slate-600 mb-1">
//                 Search Course
//               </label>
//               <input
//                 type="text"
//                 placeholder="Search by course or instructor"
//                 className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-blue-400"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//               />
//             </div>

//             {/* Category */}
//             <div>
//               <label className="block text-sm text-slate-600 mb-1">
//                 Category
//               </label>
//               <select
//                 className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-blue-400"
//                 value={category}
//                 onChange={(e) => setCategory(e.target.value)}
//               >
//                 <option value="All">All</option>
//                 <option value="Programming">Programming</option>
//                 <option value="Web Development">Web Development</option>
//                 <option value="Database">Database</option>
//                 <option value="Security">Security</option>
//                 <option value="AI">AI</option>
//                 <option value="Data Science">Data Science</option>
//                 <option value="Mobile Development">Mobile Development</option>
//                 <option value="Cloud">Cloud</option>
//                 <option value="DevOps">DevOps</option>
//                 <option value="Design">Design</option>
//                 <option value="Networking">Networking</option>
//                 <option value="Computer Science">Computer Science</option>
//               </select>
//             </div>

//             {/* Difficulty */}
//             <div>
//               <label className="block text-sm text-slate-600 mb-1">
//                 Difficulty
//               </label>
//               <select
//                 className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-blue-400"
//                 value={difficulty}
//                 onChange={(e) => setDifficulty(e.target.value)}
//               >
//                 <option value="All">All</option>
//                 <option value="Beginner">Beginner</option>
//                 <option value="Intermediate">Intermediate</option>
//                 <option value="Advanced">Advanced</option>
//               </select>
//             </div>

//           </div>
//         </div>

//         {/* Course Cards */}
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {filteredCourses.map((course) => (
//             <div
//               key={course.id}
//               className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition"
//             >
//               <img
//                 src={course.thumbnail}
//                 alt={course.title}
//                 className="w-full h-40 object-cover"
//               />

//               <div className="p-5">
//                 <h3 className="text-lg font-semibold text-slate-800">
//                   {course.title}
//                 </h3>
//                 <p className="text-sm text-slate-500">
//                   {course.category} • {course.difficulty}
//                 </p>
//                 <p className="text-sm text-slate-500">
//                   Instructor: {course.instructor}
//                 </p>

//                 <Link
//                   to={`/course-details/${course.id}`}
//                   className="mt-4 block text-center bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
//                 >
//                   View Details →
//                 </Link>

//               </div>
//             </div>
//           ))}
//         </div>

//         {filteredCourses.length === 0 && (
//           <p className="text-center text-slate-500 mt-10">
//             No courses found. Try adjusting your filters.
//           </p>
//         )}

//       </div>
//     </div>
//   );
// }

// // import { useState } from "react";
// // import { Link } from "react-router-dom";

// // export default function CourseCatalog() {
// //   // Dummy course data (will come from backend later)
// //   const courses = [
// //     {
// //       id: 1,
// //       title: "Introduction to Python",
// //       category: "Programming",
// //       difficulty: "Beginner",
// //       instructor: "John Doe",
// //       thumbnail:
// //         "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
// //     },
// //     {
// //       id: 2,
// //       title: "Web Development Basics",
// //       category: "Web Development",
// //       difficulty: "Beginner",
// //       instructor: "Emily Smith",
// //       thumbnail:
// //         "https://img.freepik.com/free-vector/web-development-concept-illustration_114360-4294.jpg",
// //     },
// //     {
// //       id: 3,
// //       title: "Advanced JavaScript",
// //       category: "Programming",
// //       difficulty: "Advanced",
// //       instructor: "Michael Brown",
// //       thumbnail:
// //         "https://img.freepik.com/free-vector/javascript-frameworks-concept-illustration_114360-7396.jpg",
// //     },
// //     {
// //       id: 4,
// //       title: "Database Management Systems",
// //       category: "Database",
// //       difficulty: "Intermediate",
// //       instructor: "Alice Johnson",
// //       thumbnail:
// //         "https://img.freepik.com/free-vector/database-storage-concept-illustration_114360-1633.jpg",
// //     },
// //     {
// //       id: 5,
// //       title: "HTML & CSS Mastery",
// //       category: "Web Development",
// //       difficulty: "Beginner",
// //       instructor: "Sarah Williams",
// //       thumbnail:
// //         "https://img.freepik.com/free-vector/coding-concept-illustration_114360-5921.jpg",
// //     },
// //     {
// //       id: 6,
// //       title: "Cybersecurity Fundamentals",
// //       category: "Security",
// //       difficulty: "Intermediate",
// //       instructor: "Robert Lee",
// //       thumbnail:
// //         "https://img.freepik.com/free-vector/antivirus-concept-illustration_114360-1621.jpg",
// //     },
// //   ];

// //   // Filters
// //   const [search, setSearch] = useState("");
// //   const [category, setCategory] = useState("All");
// //   const [difficulty, setDifficulty] = useState("All");

// //   // Filtering logic
// //   const filteredCourses = courses.filter((course) => {
// //     const matchesSearch =
// //       course.title.toLowerCase().includes(search.toLowerCase()) ||
// //       course.instructor.toLowerCase().includes(search.toLowerCase());

// //     const matchesCategory = category === "All" || course.category === category;
// //     const matchesDifficulty =
// //       difficulty === "All" || course.difficulty === difficulty;

// //     return matchesSearch && matchesCategory && matchesDifficulty;
// //   });

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-sky-50">
// //       <div className="max-w-6xl mx-auto px-4 py-10">
        
// //         {/* Header */}
// //         <h1 className="text-3xl font-semibold text-slate-800">
// //           🔍 Browse Courses
// //         </h1>
// //         <p className="text-slate-600 mb-8">
// //           Explore courses across various topics and start learning.
// //         </p>

// //         {/* Filters Section */}
// //         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
// //           <div className="grid gap-4 md:grid-cols-3">

// //             {/* Search Bar */}
// //             <div>
// //               <label className="block text-sm text-slate-600 mb-1">
// //                 Search Course
// //               </label>
// //               <input
// //                 type="text"
// //                 placeholder="Search by course or instructor"
// //                 className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-blue-400"
// //                 value={search}
// //                 onChange={(e) => setSearch(e.target.value)}
// //               />
// //             </div>

// //             {/* Category Filter */}
// //             <div>
// //               <label className="block text-sm text-slate-600 mb-1">
// //                 Category
// //               </label>
// //               <select
// //                 className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-blue-400"
// //                 value={category}
// //                 onChange={(e) => setCategory(e.target.value)}
// //               >
// //                 <option value="All">All</option>
// //                 <option value="Programming">Programming</option>
// //                 <option value="Web Development">Web Development</option>
// //                 <option value="Database">Database</option>
// //                 <option value="Security">Security</option>
// //               </select>
// //             </div>

// //             {/* Difficulty Filter */}
// //             <div>
// //               <label className="block text-sm text-slate-600 mb-1">
// //                 Difficulty
// //               </label>
// //               <select
// //                 className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-blue-400"
// //                 value={difficulty}
// //                 onChange={(e) => setDifficulty(e.target.value)}
// //               >
// //                 <option value="All">All</option>
// //                 <option value="Beginner">Beginner</option>
// //                 <option value="Intermediate">Intermediate</option>
// //                 <option value="Advanced">Advanced</option>
// //               </select>
// //             </div>

// //           </div>
// //         </div>

// //         {/* Course Cards */}
// //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// //           {filteredCourses.map((course) => (
// //             <div
// //               key={course.id}
// //               className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition"
// //             >
// //               <img
// //                 src={course.thumbnail}
// //                 alt={course.title}
// //                 className="w-full h-40 object-cover"
// //               />

// //               <div className="p-5">
// //                 <h3 className="text-lg font-semibold text-slate-800">
// //                   {course.title}
// //                 </h3>
// //                 <p className="text-sm text-slate-500">
// //                   {course.category} • {course.difficulty}
// //                 </p>
// //                 <p className="text-sm text-slate-500">
// //                   Instructor: {course.instructor}
// //                 </p>

// //                 <Link
// //                   to={`/course-details/${course.id}`}
// //                   className="mt-4 block text-center bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
// //                 >
// //                   View Details →
// //                 </Link>

// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {filteredCourses.length === 0 && (
// //           <p className="text-center text-slate-500 mt-10">
// //             No courses found. Try adjusting the filters.
// //           </p>
// //         )}

// //       </div>
// //     </div>
// //   );
// // }
