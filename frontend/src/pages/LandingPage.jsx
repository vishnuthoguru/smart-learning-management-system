import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-emerald-50 flex items-center justify-center px-6">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          {/* LOGO */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow">
              LMS
            </div>
            <h1 className="text-2xl font-bold text-slate-800">
              LMS<span className="text-indigo-600">-CMS</span>
            </h1>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight">
            Smart Learning  
            <br />
            <span className="text-indigo-600">Management System</span>
          </h2>

          <p className="mt-5 text-lg text-slate-600 max-w-xl">
            A modern LMS-CMS platform to manage courses, track learning progress,
            conduct assessments, and generate certificates — all in one secure system.
          </p>

          {/* FEATURES */}
          <div className="mt-6 grid grid-cols-2 gap-4 text-slate-600 text-sm">
            <p>✅ Role-based Access</p>
            <p>✅ Course & Quiz Management</p>
            <p>✅ Progress Tracking</p>
            <p>✅ Certificate Generation</p>
          </div>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex gap-4">
            <Link
              to="/register"
              className="px-7 py-3 rounded-xl bg-indigo-600 text-white text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="px-7 py-3 rounded-xl border border-indigo-600 text-indigo-600 text-lg font-semibold hover:bg-indigo-50 transition"
            >
              Login
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE – ILLUSTRATION CARD */}
        <div className="hidden md:block">
          <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-8 border border-slate-200">
            <img
              src="https://img.freepik.com/free-vector/online-learning-concept-illustration_114360-4766.jpg"
              alt="LMS Illustration"
              className="w-full rounded-2xl"
            />

            <div className="mt-6 text-center">
              <h3 className="text-xl font-semibold text-slate-800">
                Learn • Teach • Certify
              </h3>
              <p className="text-slate-500 mt-2">
                Designed for students, instructors, and administrators.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// import { Link } from "react-router-dom";

// export default function LandingPage() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-emerald-50 flex items-center justify-center px-6">
//       <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

//         {/* Left Content */}
//         <div>
//           <h1 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
//             Learn. Grow.  
//             <span className="text-indigo-600"> Get Certified.</span>
//           </h1>

//           <p className="mt-4 text-lg text-slate-600">
//             A modern Learning Management System to explore courses,  
//             track progress, and earn certificates — all in one place.
//           </p>

//           <div className="mt-8 flex gap-4">
//             <Link
//               to="/register"
//               className="px-6 py-3 rounded-xl bg-indigo-500 text-white text-lg font-medium hover:bg-indigo-600 transition shadow"
//             >
//               Get Started
//             </Link>

//             <Link
//               to="/login"
//               className="px-6 py-3 rounded-xl border border-indigo-500 text-indigo-600 text-lg font-medium hover:bg-indigo-50 transition"
//             >
//               Login
//             </Link>
//           </div>
//         </div>

//         {/* Right Illustration */}
//         <div className="hidden md:block">
//           <img
//             src="https://img.freepik.com/free-vector/online-learning-concept-illustration_114360-4766.jpg"
//             alt="Online Learning"
//             className="w-full max-w-lg mx-auto"
//           />
//         </div>

//       </div>
//     </div>
//   );
// }
