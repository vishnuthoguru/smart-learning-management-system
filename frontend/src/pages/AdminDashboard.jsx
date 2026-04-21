export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-semibold text-slate-800 mb-2">
          Admin Dashboard 🧑‍💼
        </h1>
        <p className="text-slate-600 mb-6">
          Monitor users, courses, and overall platform activities.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <h2 className="text-sm font-medium text-slate-500">
              Total Users
            </h2>
            <p className="mt-2 text-2xl font-semibold text-amber-600">0</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <h2 className="text-sm font-medium text-slate-500">
              Total Courses
            </h2>
            <p className="mt-2 text-2xl font-semibold text-amber-600">0</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <h2 className="text-sm font-medium text-slate-500">
              Pending Approvals
            </h2>
            <p className="mt-2 text-2xl font-semibold text-amber-600">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
