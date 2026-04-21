import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { generateCertificatePDF } from "../../utils/generateCertificate";

export default function ViewCertificate() {
  const { id } = useParams();
  const { user } = useAuth();

  // Load course
  const course = JSON.parse(localStorage.getItem("all_courses")).find(
    (c) => c.id === Number(id)
  );

  // Load saved progress & final score
  const progressData =
    JSON.parse(localStorage.getItem(`progress_${user.email}_${id}`)) || {
      progressPercent: 0,
      finalScore: 0,
    };

  const progressPercent = progressData.progressPercent || 0;
  const score = progressData.finalScore || 0;

  // Eligibility condition UPDATED ↓
  const isEligible = score >= 60 && progressPercent >= 80;

  const handleDownload = () => {
    if (!isEligible) {
      alert(
        "⚠ You need at least 60% score AND 80% course progress to download the certificate."
      );
      return;
    }

    generateCertificatePDF({
      studentName: user.name,
      courseTitle: course.title,
      completionDate: new Date().toLocaleDateString(),
      score,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-8 py-10">
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-indigo-200">

        <h1 className="text-3xl font-semibold text-indigo-700 mb-4">
          🎓 Certificate Preview
        </h1>

        {/* Course Name */}
        <p className="text-lg text-slate-700">
          Course: <span className="font-semibold">{course.title}</span>
        </p>

        {/* Progress */}
        <p className="text-lg mt-2 text-slate-700">
          Course Progress: <b>{progressPercent}%</b>
        </p>

        {/* Final Exam Score */}
        <p className="text-lg mt-2 text-slate-700">
          Final Exam Score: <b>{score}%</b>
        </p>

        {/* Eligibility Message */}
        {!isEligible && (
          <p className="mt-4 text-red-600 font-medium">
            ❌ Certificate is locked.  
            You need:
            <br />✔ 60% or above in final exam  
            <br />✔ 80% or above total progress
          </p>
        )}

        {/* Download Button */}
        <button
          onClick={handleDownload}
          className={`mt-6 px-6 py-3 rounded-xl text-lg font-semibold text-white
          ${isEligible ? "bg-indigo-600 hover:bg-indigo-700" : "bg-gray-400 cursor-not-allowed"}`}
        >
          {isEligible ? "Download Certificate as PDF" : "Certificate Locked"}
        </button>

      </div>
    </div>
  );
}
