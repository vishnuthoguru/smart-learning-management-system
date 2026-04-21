import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";

export default function CourseAnalytics() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    if (!user) return;

    // 1️⃣ Get all courses
    const allCourses =
      JSON.parse(localStorage.getItem("all_courses")) || [];

    // 2️⃣ Filter only instructor's courses (BY NAME)
    const myCourses = allCourses.filter(
      (course) => course.instructor === user.name
    );

    // 3️⃣ Build analytics per course
    const result = myCourses.map((course) => {
      let enrolled = 0;
      let completed = 0;
      let certificates = 0;
      let totalProgress = 0;

      // 4️⃣ Scan all enrollments
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("enroll_")) {
          const enrollments =
            JSON.parse(localStorage.getItem(key)) || [];

          enrollments.forEach((e) => {
            if (e.id === course.id) {
              enrolled++;
              totalProgress += e.progress || 0;

              if (e.progress >= 80) completed++;
              if (e.certificateUnlocked) certificates++;
            }
          });
        }
      });

      return {
        id: course.id,
        title: course.title,
        enrolled,
        completed,
        certificates,
        avgProgress:
          enrolled === 0
            ? 0
            : Math.round(totalProgress / enrolled),
      };
    });

    setAnalytics(result);
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-slate-50 p-8">
      <h1 className="text-3xl font-semibold mb-6">
        📊 Instructor Course Analytics
      </h1>

      {analytics.length === 0 ? (
        <p className="text-slate-600">
          No courses assigned to you yet.
        </p>
      ) : (
        <div className="space-y-6">
          {analytics.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-2xl shadow p-6 border"
            >
              <h2 className="text-xl font-semibold text-purple-700">
                {c.title}
              </h2>

              <div className="grid md:grid-cols-4 gap-4 mt-4">
                <Stat label="Enrolled" value={c.enrolled} />
                <Stat label="Completed" value={c.completed} />
                <Stat label="Certificates" value={c.certificates} />
                <Stat label="Avg Progress" value={`${c.avgProgress}%`} />
              </div>

              <div className="mt-4">
                <div className="h-3 bg-slate-200 rounded">
                  <div
                    className="h-3 bg-purple-600 rounded"
                    style={{ width: `${c.avgProgress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-slate-50 rounded-xl p-4 text-center">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-xl font-semibold text-slate-800">{value}</p>
    </div>
  );
}

// import { useAuth } from "../../context/AuthContext";
// import { useEffect, useState } from "react";

// export default function CourseAnalytics() {
//   const { user } = useAuth();

//   const [analytics, setAnalytics] = useState([]);

//   useEffect(() => {
//     if (!user) return;

//     const allCourses =
//       JSON.parse(localStorage.getItem("all_courses")) || [];

//     const myCourses = allCourses.filter(
//       (c) => c.instructorEmail === user.email
//     );

//     const result = myCourses.map((course) => {
//       let enrolled = 0;
//       let completed = 0;
//       let certificates = 0;
//       let totalProgress = 0;

//       Object.keys(localStorage).forEach((key) => {
//         if (key.startsWith("enroll_")) {
//           const enrollments =
//             JSON.parse(localStorage.getItem(key)) || [];

//           enrollments.forEach((e) => {
//             if (e.id === course.id) {
//               enrolled++;
//               totalProgress += e.progress || 0;

//               if (e.progress >= 80) completed++;
//               if (e.certificateUnlocked) certificates++;
//             }
//           });
//         }
//       });

//       return {
//         id: course.id,
//         title: course.title,
//         enrolled,
//         completed,
//         certificates,
//         avgProgress:
//           enrolled === 0 ? 0 : Math.round(totalProgress / enrolled),
//       };
//     });

//     setAnalytics(result);
//   }, [user]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-50 to-slate-50 p-8">
//       <h1 className="text-3xl font-semibold mb-6">
//         📊 Course Analytics
//       </h1>

//       {analytics.length === 0 ? (
//         <p>No analytics available.</p>
//       ) : (
//         <div className="space-y-6">
//           {analytics.map((c) => (
//             <div
//               key={c.id}
//               className="bg-white rounded-2xl shadow p-6 border"
//             >
//               <h2 className="text-xl font-semibold text-purple-700">
//                 {c.title}
//               </h2>

//               <div className="grid md:grid-cols-4 gap-4 mt-4">
//                 <Stat label="Enrolled" value={c.enrolled} />
//                 <Stat label="Completed" value={c.completed} />
//                 <Stat label="Certificates" value={c.certificates} />
//                 <Stat label="Avg Progress" value={`${c.avgProgress}%`} />
//               </div>

//               {/* Progress Bar */}
//               <div className="mt-4">
//                 <div className="h-3 bg-slate-200 rounded">
//                   <div
//                     className="h-3 bg-purple-600 rounded"
//                     style={{ width: `${c.avgProgress}%` }}
//                   />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function Stat({ label, value }) {
//   return (
//     <div className="bg-slate-50 rounded-xl p-4 text-center">
//       <p className="text-sm text-slate-500">{label}</p>
//       <p className="text-xl font-semibold text-slate-800">{value}</p>
//     </div>
//   );
// }
