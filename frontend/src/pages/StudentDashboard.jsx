// src/pages/StudentDashboard.jsx

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAllCertificates } from "../utils/certificateUtils";

export default function StudentDashboard() {
  const { user } = useAuth();

  const [enrolledCount, setEnrolledCount] = useState(0);
  const [inProgressCount, setInProgressCount] = useState(0);
  const [certificateCount, setCertificateCount] = useState(0);

  useEffect(() => {
    if (!user) return;

    // Fetch enrolled courses
    const enrolled =
      JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

    setEnrolledCount(enrolled.length);

    // Count in-progress (progress < 100)
    const inProgress = enrolled.filter((c) => c.progress < 80);
    setInProgressCount(inProgress.length);

    // Certificates earned
    const certs = getAllCertificates(user.email);
    setCertificateCount(certs.length);
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* Welcome Section */}
        <h1 className="text-3xl font-semibold text-slate-800 mb-1">
          Welcome, Student 🎓
        </h1>
        <p className="text-slate-600 mb-8">
          Track your learning progress and access your courses here.
        </p>

        {/* Dashboard Cards */}
        <div className="grid gap-5 md:grid-cols-3">

          {/* Enrolled Courses */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
            <h2 className="text-sm text-slate-500 font-medium">
              Enrolled Courses
            </h2>
            <p className="mt-3 text-4xl font-bold text-blue-600">{enrolledCount}</p>
          </div>

          {/* In-Progress Courses */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
            <h2 className="text-sm text-slate-500 font-medium">
              In Progress
            </h2>
            <p className="mt-3 text-4xl font-bold text-blue-600">{inProgressCount}</p>
          </div>

          {/* Certificates Earned */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
            <h2 className="text-sm text-slate-500 font-medium">
              Certificates Earned
            </h2>
            <p className="mt-3 text-4xl font-bold text-blue-600">{certificateCount}</p>
          </div>
        </div>

        {/* Quick Links */}
        <h2 className="text-xl font-semibold text-slate-800 mt-10 mb-4">
          Quick Access
        </h2>

        <div className="grid gap-5 md:grid-cols-3">

          {/* My Courses Link */}
          <Link
            to="/student/my-courses"
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
          >
            <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
              📚 My Courses
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              View your enrolled and ongoing courses.
            </p>
          </Link>

          {/* Browse Catalog */}
          <Link
            to="/student/catalog"
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
          >
            <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
              🔍 Browse Courses
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Explore new courses and start learning.
            </p>
          </Link>

          {/* Certificates */}
          <Link
            to="/student/certificates"
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
          >
            <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
              🏅 My Certificates
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Download and view your earned certificates.
            </p>
          </Link>

        </div>
      </div>
    </div>
  );
}

// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { getAllCertificates } from "../utils/certificateUtils";

// export default function StudentDashboard() {
//   const { user } = useAuth();
  
//   const [enrolledCourses, setEnrolledCourses] = useState([]);
//   const [inProgress, setInProgress] = useState(0);
//   const [certCount, setCertCount] = useState(0);

//   useEffect(() => {
//     const enrolled =
//       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

//     setEnrolledCourses(enrolled);

//     // In Progress = courses that are not 100%
//     const progressCount = enrolled.filter(c => c.progress < 100).length;
//     setInProgress(progressCount);

//     // Certificates count
//     const certificates = getAllCertificates(user.email);
//     setCertCount(certificates.length);
//   }, [user.email]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-slate-50">
//       <div className="max-w-6xl mx-auto px-4 py-10">

//         {/* Welcome Section */}
//         <h1 className="text-3xl font-semibold text-slate-800 mb-1">
//           Welcome, Student 🎓
//         </h1>
//         <p className="text-slate-600 mb-8">
//           Track your learning progress and access your courses here.
//         </p>

//         {/* Dashboard Cards */}
//         <div className="grid gap-5 md:grid-cols-3">

//           {/* Enrolled Courses */}
//           <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
//             <h2 className="text-sm text-slate-500 font-medium">Enrolled Courses</h2>
//             <p className="mt-3 text-4xl font-bold text-blue-600">
//               {enrolledCourses.length}
//             </p>
//           </div>

//           {/* In-Progress Courses */}
//           <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
//             <h2 className="text-sm text-slate-500 font-medium">In Progress</h2>
//             <p className="mt-3 text-4xl font-bold text-blue-600">
//               {inProgress}
//             </p>
//           </div>

//           {/* Certificates */}
//           <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
//             <h2 className="text-sm text-slate-500 font-medium">Certificates Earned</h2>
//             <p className="mt-3 text-4xl font-bold text-blue-600">
//               {certCount}
//             </p>
//           </div>
//         </div>

//         {/* Quick Links */}
//         <h2 className="text-xl font-semibold text-slate-800 mt-10 mb-4">
//           Quick Access
//         </h2>

//         <div className="grid gap-5 md:grid-cols-3">

//           {/* My Courses Link */}
//           <a
//             href="/student/my-courses"
//             className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
//           >
//             <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
//               📚 My Courses
//             </h3>
//             <p className="text-sm text-slate-500 mt-1">
//               View your enrolled and ongoing courses.
//             </p>
//           </a>

//           {/* Browse Catalog */}
//           <a
//             href="/student/catalog"
//             className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
//           >
//             <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
//               🔍 Browse Courses
//             </h3>
//             <p className="text-sm text-slate-500 mt-1">
//               Explore new courses and start learning.
//             </p>
//           </a>

//           {/* Certificates */}
//           <a
//             href="/student/certificates"
//             className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
//           >
//             <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
//               🏅 My Certificates
//             </h3>
//             <p className="text-sm text-slate-500 mt-1">
//               Download and view your earned certificates.
//             </p>
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

// // export default function StudentDashboard() {
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-slate-50">
// //       <div className="max-w-6xl mx-auto px-4 py-10">

// //         {/* Welcome Section */}
// //         <h1 className="text-3xl font-semibold text-slate-800 mb-1">
// //           Welcome, Student 🎓
// //         </h1>
// //         <p className="text-slate-600 mb-8">
// //           Track your learning progress and access your courses here.
// //         </p>

// //         {/* Dashboard Cards */}
// //         <div className="grid gap-5 md:grid-cols-3">

// //           {/* Enrolled Courses */}
// //           <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
// //             <h2 className="text-sm text-slate-500 font-medium">
// //               Enrolled Courses
// //             </h2>
// //             <p className="mt-3 text-4xl font-bold text-blue-600">0</p>
// //           </div>

// //           {/* In-Progress Courses */}
// //           <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
// //             <h2 className="text-sm text-slate-500 font-medium">
// //               In Progress
// //             </h2>
// //             <p className="mt-3 text-4xl font-bold text-blue-600">0</p>
// //           </div>

// //           {/* Certificates */}
// //           <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
// //             <h2 className="text-sm text-slate-500 font-medium">
// //               Certificates Earned
// //             </h2>
// //             <p className="mt-3 text-4xl font-bold text-blue-600">0</p>
// //           </div>
// //         </div>

// //         {/* Quick Links */}
// //         <h2 className="text-xl font-semibold text-slate-800 mt-10 mb-4">
// //           Quick Access
// //         </h2>

// //         <div className="grid gap-5 md:grid-cols-3">

// //           {/* My Courses Link */}
// //           <a
// //             href="/student/my-courses"
// //             className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
// //           >
// //             <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
// //               📚 My Courses
// //             </h3>
// //             <p className="text-sm text-slate-500 mt-1">
// //               View your enrolled and ongoing courses.
// //             </p>
// //           </a>

// //           {/* Browse Catalog */}
// //           <a
// //             href="/student/catalog"
// //             className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
// //           >
// //             <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
// //               🔍 Browse Courses
// //             </h3>
// //             <p className="text-sm text-slate-500 mt-1">
// //               Explore new courses and start learning.
// //             </p>
// //           </a>

// //           {/* Certificates */}
// //           <a
// //             href="/student/certificates"
// //             className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition group"
// //           >
// //             <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
// //               🏅 My Certificates
// //             </h3>
// //             <p className="text-sm text-slate-500 mt-1">
// //               Download and view your earned certificates.
// //             </p>
// //           </a>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

