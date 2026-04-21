import { useAuth } from "../../context/AuthContext";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function StudentAnalytics() {
  const { user } = useAuth();

  const enrolled =
    JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

  let completedTopics = 0;
  let pendingTopics = 0;

  enrolled.forEach((course) => {
    const totalLessons = Object.keys(course.lessonProgress || {}).length || 10;
    const completed = Object.values(course.lessonProgress || {}).filter(Boolean).length;

    completedTopics += completed;
    pendingTopics += totalLessons - completed;
  });

  /* PIE CHART */
  const pieData = {
    labels: ["Completed Topics", "Pending Topics"],
    datasets: [
      {
        data: [completedTopics, pendingTopics],
        backgroundColor: ["#22c55e", "#facc15"],
      },
    ],
  };

  /* BAR CHART */
  const barData = {
    labels: enrolled.map((c) => c.title),
    datasets: [
      {
        label: "Course Progress (%)",
        data: enrolled.map((c) => c.progress || 0),
        backgroundColor: "#6366f1",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <h1 className="text-3xl font-semibold mb-6">📊 Learning Analytics</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-lg font-semibold mb-4">
            Topics Completion Status
          </h2>
          <Pie data={pieData} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-lg font-semibold mb-4">
            Course Progress Overview
          </h2>
          <Bar data={barData} />
        </div>
      </div>
    </div>
  );
}
