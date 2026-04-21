import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function MyCourses() {

  const { user } = useAuth();

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    const storedCourses =
      JSON.parse(localStorage.getItem("all_courses")) || [];

    const myCourses = storedCourses.filter(
      (c) => c.instructorEmail === user.email
    );

    setCourses(myCourses);

  }, [user]);

  const deleteCourse = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    const storedCourses =
      JSON.parse(localStorage.getItem("all_courses")) || [];

    const updatedCourses = storedCourses.filter(
      (course) => course.id !== id
    );

    localStorage.setItem(
      "all_courses",
      JSON.stringify(updatedCourses)
    );

    const myCourses = updatedCourses.filter(
      (c) => c.instructorEmail === user.email
    );

    setCourses(myCourses);

    alert("Course deleted successfully");

  };

  return (
    <div className="p-8">

      <h1 className="text-2xl font-semibold mb-6">
        📚 My Courses
      </h1>

      {courses.length === 0 ? (
        <p>No courses created yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">

          {courses.map((course) => (

            <div
              key={course.id}
              className="bg-white p-5 rounded-xl shadow"
            >

              <img
                src={course.thumbnail}
                className="w-full h-32 object-cover rounded mb-3"
              />

              <h2 className="font-semibold">
                {course.title}
              </h2>

              <p className="text-sm text-slate-500">
                {course.category} • {course.difficulty}
              </p>

              <div className="flex gap-3 mt-4">

                <Link
                  to={`/instructor/course/${course.id}/students`}
                  className="text-purple-600"
                >
                  View Students
                </Link>

                <button
                  onClick={() => deleteCourse(course.id)}
                  className="text-red-600"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}
// import { useAuth } from "../../context/AuthContext";
// import { Link } from "react-router-dom";

// export default function MyCourses() {
//   const { user } = useAuth();

//   const courses =
//     JSON.parse(localStorage.getItem("all_courses")) || [];

//   const myCourses = courses.filter(
//     (c) => c.instructorEmail === user.email
//   );

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-semibold mb-6">📚 My Courses</h1>

//       {myCourses.length === 0 ? (
//         <p>No courses created yet.</p>
//       ) : (
//         <div className="grid md:grid-cols-3 gap-5">
//           {myCourses.map((course) => (
//             <div key={course.id} className="bg-white p-5 rounded-xl shadow">
//               <h2 className="font-semibold">{course.title}</h2>
//               <p className="text-sm text-slate-500">
//                 Status: {course.published ? "Published" : "Draft"}
//               </p>

//               <Link
//                 to={`/instructor/course/${course.id}/students`}
//                 className="block mt-3 text-purple-600"
//               >
//                 View Students →
//               </Link>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
