import { useAuth } from "../../context/AuthContext";

export default function MyProfile() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-slate-50 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow border p-8">

        <h1 className="text-3xl font-semibold text-slate-800 mb-6">
          👤 My Profile
        </h1>

        {/* Avatar */}
        <div className="flex items-center gap-6 mb-8">
          <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-3xl font-bold text-indigo-600">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              {user.name}
            </h2>
            <p className="text-slate-500">{user.email}</p>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid gap-4">
          <ProfileRow label="Full Name" value={user.name} />
          <ProfileRow label="Email Address" value={user.email} />
          <ProfileRow label="Role" value={user.role} />
          <ProfileRow
            label="Account Created"
            value={new Date().toLocaleDateString()}
          />
        </div>

      </div>
    </div>
  );
}

function ProfileRow({ label, value }) {
  return (
    <div className="flex justify-between bg-slate-50 p-4 rounded-xl border">
      <span className="text-slate-600 font-medium">{label}</span>
      <span className="text-slate-800">{value}</span>
    </div>
  );
}
