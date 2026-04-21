


import { useAuth } from "../../context/AuthContext";
import { getAllCertificates } from "../../utils/certificateUtils";
import { useEffect, useState } from "react";

export default function MyCertificates() {
  const { user } = useAuth();

  const [certificates, setCertificates] = useState([]);
  const [allCourses, setAllCourses] = useState([]);

  useEffect(() => {
    const certList = getAllCertificates(user.email);
    setCertificates(certList);

    const stored = JSON.parse(localStorage.getItem("all_courses")) || [];
    setAllCourses(stored);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-slate-800">🏅 My Certificates</h1>

      {certificates.length === 0 ? (
        <p className="mt-6 text-slate-600">No certificates earned yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {certificates.map((courseId) => {
            const course = allCourses.find((c) => c.id === Number(courseId));
            if (!course) return null;

            return (
              <div
                key={courseId}
                className="p-5 bg-white rounded-xl border shadow hover:shadow-lg transition"
              >
                <h2 className="text-xl font-semibold text-slate-800 mb-2">
                  {course.title}
                </h2>
                <p className="text-slate-600">You have successfully completed this course.</p>

                <a
                  href={`/certificate/${courseId}`}
                  className="inline-block mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg"
                >
                  View / Download Certificate
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


// // import { useAuth } from "../../context/AuthContext";
// // import { useEffect, useState } from "react";
// // import { getAllCertificates } from "../../utils/certificateUtils";
// // import { Link } from "react-router-dom";

// // export default function MyCertificates() {
// //   const { user } = useAuth();
// //   const [certificates, setCertificates] = useState([]);

// //   useEffect(() => {
// //     if (!user) return;

// //     const data = getAllCertificates(user.email);
// //     setCertificates(data);
// //   }, [user]);

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
// //       <h1 className="text-3xl font-semibold text-slate-800 mb-6">
// //         🏅 My Certificates
// //       </h1>

// //       {certificates.length === 0 ? (
// //         <p className="text-slate-600 text-lg">
// //           You have not earned any certificates yet.
// //         </p>
// //       ) : (
// //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// //           {certificates.map((cert, index) => (
// //             <div
// //               key={index}
// //               className="bg-white shadow rounded-xl p-5 border border-slate-200"
// //             >
// //               <h2 className="text-xl font-semibold text-slate-800">
// //                 {cert.courseTitle}
// //               </h2>

// //               <p className="text-sm text-slate-500 mt-1">
// //                 Completed on: {cert.date}
// //               </p>

// //               <p className="text-xs text-slate-400 mt-1">
// //                 Certificate ID: {cert.certificateId}
// //               </p>

// //               <Link
// //                 to={`/student/certificate/${cert.courseId}`}
// //                 className="mt-4 block text-center bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg"
// //               >
// //                 View / Download Certificate
// //               </Link>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }