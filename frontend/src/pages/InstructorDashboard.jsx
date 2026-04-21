import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function InstructorDashboard() {
  const { user } = useAuth();

  const [totalCourses, setTotalCourses] = useState(0);
  const [publishedCourses, setPublishedCourses] = useState(0);
  const [enrolledStudents, setEnrolledStudents] = useState(0);

  useEffect(() => {
    if (!user) return;

    const allCourses =
      JSON.parse(localStorage.getItem("all_courses")) || [];

    const myCourses = allCourses.filter(
      (c) => c.instructorEmail === user.email
    );

    setTotalCourses(myCourses.length);
    setPublishedCourses(myCourses.filter((c) => c.published).length);

    // Count students enrolled in instructor's courses
    let studentCount = 0;

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("enroll_")) {
        const enrollments = JSON.parse(localStorage.getItem(key)) || [];
        enrollments.forEach((e) => {
          if (myCourses.some((c) => c.id === e.id)) {
            studentCount++;
          }
        });
      }
    });

    setEnrolledStudents(studentCount);
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-8">

        <h1 className="text-3xl font-semibold text-slate-800 mb-2">
          Instructor Dashboard 🧑‍🏫
        </h1>
        <p className="text-slate-600 mb-6">
          Manage your courses, students, and assessments.
        </p>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white rounded-2xl shadow border p-4">
            <h2 className="text-sm text-slate-500">Total Courses</h2>
            <p className="mt-2 text-2xl font-semibold text-purple-600">
              {totalCourses}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow border p-4">
            <h2 className="text-sm text-slate-500">Published</h2>
            <p className="mt-2 text-2xl font-semibold text-purple-600">
              {publishedCourses}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow border p-4">
            <h2 className="text-sm text-slate-500">Enrolled Students</h2>
            <p className="mt-2 text-2xl font-semibold text-purple-600">
              {enrolledStudents}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-semibold text-slate-800 mt-10 mb-4">
          Quick Actions
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          <Link
            to="/instructor/my-courses"
            className="bg-white p-6 rounded-2xl shadow border hover:shadow-md"
          >
            📚 My Courses
          </Link>

          <Link
            to="/instructor/create-course"
            className="bg-white p-6 rounded-2xl shadow border hover:shadow-md"
          >
            ➕ Create Course
          </Link>

          <Link
            to="/instructor/analytics"
            className="bg-white p-6 rounded-2xl shadow border hover:shadow-md"
          >
            📊 Course Analytics
          </Link>

          
        </div>
      </div>
    </div>
  );
}

// export default function InstructorDashboard() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-slate-50">
//       <div className="max-w-6xl mx-auto px-4 py-8">
//         <h1 className="text-3xl font-semibold text-slate-800 mb-2">
//           Instructor Dashboard 🧑‍🏫
//         </h1>
//         <p className="text-slate-600 mb-6">
//           Manage your courses, students, and assessments.
//         </p>

//         <div className="grid gap-4 md:grid-cols-3">
//           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
//             <h2 className="text-sm font-medium text-slate-500">
//               Total Courses
//             </h2>
//             <p className="mt-2 text-2xl font-semibold text-purple-600">0</p>
//           </div>
//           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
//             <h2 className="text-sm font-medium text-slate-500">
//               Published
//             </h2>
//             <p className="mt-2 text-2xl font-semibold text-purple-600">0</p>
//           </div>
//           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
//             <h2 className="text-sm font-medium text-slate-500">
//               Enrolled Students
//             </h2>
//             <p className="mt-2 text-2xl font-semibold text-purple-600">0</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
