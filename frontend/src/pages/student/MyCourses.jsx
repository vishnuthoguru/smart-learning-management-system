import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function MyCourses() {

  const { user } = useAuth();

  if (!user) {
    return (
      <div className="p-10 text-center text-slate-600">
        Please login to see your courses.
      </div>
    );
  }

  const enrolledCourses =
    JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

  const inProgressCourses = enrolledCourses.filter(
    (course) => (course.progress || 0) < 100
  );

  const completedCourses = enrolledCourses.filter(
    (course) => (course.progress || 0) >= 100
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-sky-50 to-slate-50">

      <div className="max-w-6xl mx-auto px-4 py-10">

        <h1 className="text-3xl font-semibold text-slate-800">
          📚 My Courses
        </h1>

        <p className="text-slate-600 mb-8">
          Your enrolled courses and progress.
        </p>

        {/* ================= IN PROGRESS ================= */}

        <h2 className="text-xl font-semibold text-slate-800 mb-4">
          ⏳ In Progress
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {inProgressCourses.length === 0 && (
            <p className="text-slate-500">
              No active courses yet.
            </p>
          )}

          {inProgressCourses.map((course) => (

            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition"
            >

              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-40 object-cover"
              />

              <div className="p-5">

                <h3 className="font-semibold text-lg text-slate-800">
                  {course.title}
                </h3>

                <p className="text-sm text-slate-500">
                  Instructor: {course.instructor}
                </p>

                {/* Progress bar */}

                <div className="mt-4">

                  <div className="w-full bg-slate-200 rounded-full h-2.5">

                    <div
                      className="bg-blue-500 h-2.5 rounded-full"
                      style={{ width: `${course.progress || 0}%` }}
                    />

                  </div>

                  <p className="text-sm text-slate-600 mt-1">
                    {course.progress || 0}% completed
                  </p>

                </div>

                <Link
                  to={`/course/${course.id}`}
                  className="mt-4 block text-center bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
                >
                  Continue Learning →
                </Link>

              </div>

            </div>

          ))}

        </div>

        {/* ================= COMPLETED ================= */}

        <h2 className="text-xl font-semibold text-slate-800 mt-12 mb-4">
          🏁 Completed Courses
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {completedCourses.length === 0 && (
            <p className="text-slate-500">
              No completed courses yet.
            </p>
          )}

          {completedCourses.map((course) => (

            <div
              key={course.id}
              className="bg-green-50 rounded-2xl shadow-sm border border-green-300 overflow-hidden hover:shadow-lg transition"
            >

              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-40 object-cover"
              />

              <div className="p-5">

                <h3 className="font-semibold text-lg text-slate-800">
                  {course.title}
                </h3>

                <p className="text-sm text-slate-500">
                  Instructor: {course.instructor}
                </p>

                <div className="mt-3 text-sm text-green-700 font-medium">
                  ✅ 100% Completed
                </div>

                <Link
                  to={`/certificate/${course.id}`}
                  className="mt-4 block text-center bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
                >
                  View / Download Certificate →
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

// // src/pages/student/MyCourses.jsx
// import { Link } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// export default function MyCourses() {
//   const { user } = useAuth();

//   const allEnrolled =
//     JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

//   const inProgressCourses = allEnrolled.filter(
//     (c) => (c.progress || 0) < 100
//   );

//   const completedCourses = allEnrolled.filter(
//     (c) => (c.progress || 0) >= 100
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-slate-50">
//       <div className="max-w-6xl mx-auto px-4 py-10">

//         <h1 className="text-3xl font-semibold text-slate-800">📚 My Courses</h1>
//         <p className="text-slate-600 mb-8">
//           Your enrolled courses, progress, and completed learning.
//         </p>

//         {/* In Progress */}
//         <h2 className="text-xl font-semibold text-slate-800 mb-4">
//           ⏳ In Progress
//         </h2>

//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {inProgressCourses.length === 0 && (
//             <p className="text-slate-500">No active courses yet.</p>
//           )}

//           {inProgressCourses.map((course) => (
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
//                 <h3 className="font-semibold text-lg text-slate-800">
//                   {course.title}
//                 </h3>
//                 <p className="text-sm text-slate-500">
//                   Instructor: {course.instructor}
//                 </p>

//                 <div className="mt-4">
//                   <div className="w-full bg-slate-200 rounded-full h-2.5">
//                     <div
//                       className="bg-blue-500 h-2.5 rounded-full"
//                       style={{ width: `${course.progress || 0}%` }}
//                     />
//                   </div>
//                   <p className="text-sm text-slate-600 mt-1">
//                     {course.progress || 0}% completed
//                   </p>
//                 </div>

//                 <Link
//                   to={`/course/${course.id}`}
//                   className="mt-4 block text-center bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
//                 >
//                   Continue Learning →
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Completed */}
//         <h2 className="text-xl font-semibold text-slate-800 mt-12 mb-4">
//           🏁 Completed Courses
//         </h2>

//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {completedCourses.length === 0 && (
//             <p className="text-slate-500">No completed courses yet.</p>
//           )}

//           {completedCourses.map((course) => (
//             <div
//               key={course.id}
//               className="bg-green-50 rounded-2xl shadow-sm border border-green-300 overflow-hidden hover:shadow-lg transition"
//             >
//               <img
//                 src={course.thumbnail}
//                 alt={course.title}
//                 className="w-full h-40 object-cover"
//               />

//               <div className="p-5">
//                 <h3 className="font-semibold text-lg text-slate-800">
//                   {course.title}
//                 </h3>
//                 <p className="text-sm text-slate-500">
//                   Instructor: {course.instructor}
//                 </p>

//                 <div className="mt-3 text-sm text-green-700 font-medium">
//                   ✅ 100% Completed
//                 </div>

//                 <Link
//                   to={`/certificate/${course.id}`}
//                   className="mt-4 block text-center bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
//                 >
//                   View / Download Certificate →
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }

// // import { Link } from "react-router-dom";
// // import { useAuth } from "../../context/AuthContext";

// // export default function MyCourses() {
// //   const { user } = useAuth();

// //   const allEnrolled =
// //     JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

// //   const inProgressCourses = allEnrolled.filter(
// //     (c) => (c.progress || 0) < 100
// //   );

// //   const completedCourses = allEnrolled.filter(
// //     (c) => (c.progress || 0) >= 100
// //   );

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-slate-50">
// //       <div className="max-w-6xl mx-auto px-4 py-10">

// //         {/* Header */}
// //         <h1 className="text-3xl font-semibold text-slate-800">📚 My Courses</h1>
// //         <p className="text-slate-600 mb-8">
// //           Your enrolled courses, progress, and completed learning.
// //         </p>

// //         {/* In Progress */}
// //         <h2 className="text-xl font-semibold text-slate-800 mb-4">
// //           ⏳ In Progress
// //         </h2>

// //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// //           {inProgressCourses.length === 0 && (
// //             <p className="text-slate-500">No active courses yet.</p>
// //           )}

// //           {inProgressCourses.map((course) => (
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
// //                 <h3 className="font-semibold text-lg text-slate-800">
// //                   {course.title}
// //                 </h3>
// //                 <p className="text-sm text-slate-500">
// //                   Instructor: {course.instructor}
// //                 </p>

// //                 {/* Progress Bar */}
// //                 <div className="mt-4">
// //                   <div className="w-full bg-slate-200 rounded-full h-2.5">
// //                     <div
// //                       className="bg-blue-500 h-2.5 rounded-full"
// //                       style={{ width: `${course.progress || 0}%` }}
// //                     />
// //                   </div>
// //                   <p className="text-sm text-slate-600 mt-1">
// //                     {course.progress || 0}% completed
// //                   </p>
// //                 </div>

// //                 <Link
// //                   to={`/course/${course.id}`}
// //                   className="mt-4 block text-center bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
// //                 >
// //                   Continue Learning →
// //                 </Link>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Completed */}
// //         <h2 className="text-xl font-semibold text-slate-800 mt-12 mb-4">
// //           🏁 Completed Courses
// //         </h2>

// //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// //           {completedCourses.length === 0 && (
// //             <p className="text-slate-500">No completed courses yet.</p>
// //           )}

// //           {completedCourses.map((course) => (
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
// //                 <h3 className="font-semibold text-lg text-slate-800">
// //                   {course.title}
// //                 </h3>
// //                 <p className="text-sm text-slate-500">
// //                   Instructor: {course.instructor}
// //                 </p>

// //                 <Link
// //                   to={`/certificate/${course.id}`}
// //                   className="mt-4 block text-center bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
// //                 >
// //                   View Certificate →
// //                 </Link>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }

// // // import { Link } from "react-router-dom";
// // // import { useAuth } from "../../context/AuthContext";



// // // export default function MyCourses() {
// // //     const { user } = useAuth();

// // //   // ⭐ In-progress courses (3 items)
// // //  const inProgressCourses =   JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

// // //  //[
// // // //     {
// // // //       id: 1,
// // // //       title: "Introduction to Python",
// // // //       thumbnail:
// // // //         "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
// // // //       progress: 45,
// // // //       instructor: "John Doe",
// // // //     },
// // // //     {
// // // //       id: 2,
// // // //       title: "Frontend Web Development",
// // // //       thumbnail:
// // // //         "https://img.freepik.com/free-vector/web-development-concept-illustration_114360-4294.jpg",
// // // //       progress: 68,
// // // //       instructor: "Emily Smith",
// // // //     },
// // // //     {
// // // //       id: 3,
// // // //       title: "Database Management Systems",
// // // //       thumbnail:
// // // //         "https://img.freepik.com/free-vector/database-storage-concept-illustration_114360-1633.jpg",
// // // //       progress: 25,
// // // //       instructor: "Michael Brown",
// // // //     },
// // //   //];

// // //   // ⭐ Completed courses (5 items)
// // //   const completedCourses = [
// // //     {
// // //       id: 4,
// // //       title: "Data Structures in Java",
// // //       thumbnail:
// // //         "https://img.freepik.com/free-vector/data-structure-concept-illustration_114360-4708.jpg",
// // //       instructor: "Alice Johnson",
// // //     },
// // //     {
// // //       id: 5,
// // //       title: "Operating Systems Fundamentals",
// // //       thumbnail:
// // //         "https://img.freepik.com/free-vector/computer-engineering-concept-illustration_114360-7143.jpg",
// // //       instructor: "Robert Lee",
// // //     },
// // //     {
// // //       id: 6,
// // //       title: "HTML & CSS Basics",
// // //       thumbnail:
// // //         "https://img.freepik.com/free-vector/coding-concept-illustration_114360-5921.jpg",
// // //       instructor: "Olivia Garcia",
// // //     },
// // //     {
// // //       id: 7,
// // //       title: "JavaScript Essentials",
// // //       thumbnail:
// // //         "https://img.freepik.com/free-vector/javascript-frameworks-concept-illustration_114360-7396.jpg",
// // //       instructor: "Sophia Martin",
// // //     },
// // //     {
// // //       id: 8,
// // //       title: "Git & GitHub Version Control",
// // //       thumbnail:
// // //         "https://img.freepik.com/free-vector/software-version-control-concept-illustration_114360-4761.jpg",
// // //       instructor: "Daniel Wilson",
// // //     },
// // //   ];

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-slate-50">
// // //       <div className="max-w-6xl mx-auto px-4 py-10">

// // //         {/* Header */}
// // //         <h1 className="text-3xl font-semibold text-slate-800">📚 My Courses</h1>
// // //         <p className="text-slate-600 mb-8">
// // //           Your enrolled courses, progress, and completed learning.
// // //         </p>

// // //         {/* In Progress Section */}
// // //         <h2 className="text-xl font-semibold text-slate-800 mb-4">
// // //           ⏳ In Progress
// // //         </h2>

// // //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// // //           {inProgressCourses.map((course) => (
// // //             <div
// // //               key={course.id}
// // //               className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition"
// // //             >
// // //               <img
// // //                 src={course.thumbnail}
// // //                 alt={course.title}
// // //                 className="w-full h-40 object-cover"
// // //               />

// // //               <div className="p-5">
// // //                 <h3 className="font-semibold text-lg text-slate-800">
// // //                   {course.title}
// // //                 </h3>
// // //                 <p className="text-sm text-slate-500">
// // //                   Instructor: {course.instructor}
// // //                 </p>

// // //                 {/* Progress Bar */}
// // //                 <div className="mt-4">
// // //                   <div className="w-full bg-slate-200 rounded-full h-2.5">
// // //                     <div
// // //                       className="bg-blue-500 h-2.5 rounded-full"
// // //                       style={{ width: `${course.progress}%` }}
// // //                     />
// // //                   </div>
// // //                   <p className="text-sm text-slate-600 mt-1">
// // //                     {course.progress}% completed
// // //                   </p>
// // //                 </div>

// // //                 <Link
// // //                   to={`/course/${course.id}`}
// // //                   className="mt-4 block text-center bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
// // //                 >
// // //                   Continue Learning →
// // //                 </Link>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {/* Completed Courses */}
// // //         <h2 className="text-xl font-semibold text-slate-800 mt-12 mb-4">
// // //           🏁 Completed Courses
// // //         </h2>

// // //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// // //           {completedCourses.map((course) => (
// // //             <div
// // //               key={course.id}
// // //               className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition"
// // //             >
// // //               <img
// // //                 src={course.thumbnail}
// // //                 alt={course.title}
// // //                 className="w-full h-40 object-cover"
// // //               />

// // //               <div className="p-5">
// // //                 <h3 className="font-semibold text-lg text-slate-800">
// // //                   {course.title}
// // //                 </h3>
// // //                 <p className="text-sm text-slate-500">
// // //                   Instructor: {course.instructor}
// // //                 </p>

// // //                 <Link
// // //                   to={`/certificate/${course.id}`}
// // //                   className="mt-4 block text-center bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
// // //                 >
// // //                   View Certificate →
// // //                 </Link>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>

// // //       </div>
// // //     </div>
// // //   );
// // // }
