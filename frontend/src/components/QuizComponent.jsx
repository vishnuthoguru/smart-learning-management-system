import { useState } from "react";
import { unlockCertificate } from "../utils/certificateUtils";

export default function QuizComponent({ lesson, onPass, courseId, user }) {
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  const submitQuiz = () => {
    let correct = 0;
    lesson.questions.forEach((q, index) => {
      if (selected[index] === q.answer) correct++;
    });

    const percentage = Math.round((correct / lesson.questions.length) * 100);
    setScore(percentage);
    setSubmitted(true);

    const enrollKey = `enroll_${user.email}`;
    const enrolled = JSON.parse(localStorage.getItem(enrollKey)) || [];

    // -----------------------------
    // ⭐ FINAL EXAM LOGIC
    // -----------------------------
    if (lesson.final === true) {
      if (percentage >= 60) {
        alert("🎉 Final Exam Passed! Certificate Unlocked!");

        // Update this course to 100%
        const updated = enrolled.map((c) => {
          if (Number(c.id) === Number(courseId)) {
            return {
              ...c,
              progress: 100,
              completed: true,
              completedLessons: c.totalLessons, // ⭐ Force full completion
            };
          }
          return c;
        });

        localStorage.setItem(enrollKey, JSON.stringify(updated));

        // Unlock certificate
        unlockCertificate(courseId, user.email);
      } else {
        alert(`❌ Final Exam Failed. Score: ${percentage}%`);
      }

      return;
    }

    // -----------------------------
    // ⭐ NORMAL QUIZZES
    // -----------------------------
    if (percentage >= 60) {
      alert(`🎉 Quiz Passed! Score: ${percentage}%`);
      onPass(); // Continue Learning Logic
    } else {
      alert(`❌ Quiz Failed. Score: ${percentage}%`);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{lesson.title}</h2>

      {lesson.questions.map((q, i) => (
        <div key={i} className="mb-6 bg-slate-100 p-4 rounded">
          <p className="font-medium">{q.q}</p>

          {q.options.map((opt, idx) => (
            <label key={idx} className="block mt-2">
              <input
                type="radio"
                name={`q${i}`}
                onChange={() =>
                  setSelected({ ...selected, [i]: idx })
                }
              />
              <span className="ml-2">{opt}</span>
            </label>
          ))}
        </div>
      ))}

      {!submitted ? (
        <button
          onClick={submitQuiz}
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Submit Quiz
        </button>
      ) : (
        <p className="mt-4 text-lg font-semibold">Score: {score}%</p>
      )}
    </div>
  );
}
