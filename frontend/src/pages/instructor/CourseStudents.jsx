import { useParams } from "react-router-dom";

export default function CourseStudents() {
  const { id } = useParams();

  const students = [];

  Object.keys(localStorage).forEach((key) => {
    if (key.startsWith("enroll_")) {
      const email = key.replace("enroll_", "");
      const enrollments = JSON.parse(localStorage.getItem(key)) || [];
      if (enrollments.some((c) => c.id === Number(id))) {
        students.push(email);
      }
    }
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-4">👨‍🎓 Enrolled Students</h1>

      {students.length === 0 ? (
        <p>No students enrolled yet.</p>
      ) : (
        <ul className="list-disc ml-6">
          {students.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
