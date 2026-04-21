import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";

export default function PaymentHistory() {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    if (!user) return;

    const paymentKey = `payments_${user.email}`;
    const storedPayments =
      JSON.parse(localStorage.getItem(paymentKey)) || [];

    console.log("📥 Loaded payments:", storedPayments); // DEBUG LOG

    setPayments(storedPayments);
  }, [user]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-6">💳 Payment History</h1>

      {payments.length === 0 ? (
        <p className="text-slate-500">
          No payments found. Please enroll in a course.
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow border">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Course</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Transaction ID</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p, i) => (
                <tr key={i} className="border-t">
                  <td className="p-3">{p.course}</td>
                  <td className="p-3">₹{p.amount}</td>
                  <td className="p-3">{p.date}</td>
                  <td className="p-3">{p.txn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


// import { useAuth } from "../../context/AuthContext";

// export default function PaymentHistory() {
//   const { user } = useAuth();

//   const payments =
//     JSON.parse(localStorage.getItem(`payments_${user.email}`)) || [];

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-semibold mb-6">💳 Payment History</h1>

//       {payments.length === 0 ? (
//         <p className="text-slate-500">No payments found.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full border border-slate-200">
//             <thead className="bg-slate-100">
//               <tr>
//                 <th className="p-3 text-left">Course</th>
//                 <th className="p-3 text-left">Amount</th>
//                 <th className="p-3 text-left">Date</th>
//                 <th className="p-3 text-left">Transaction ID</th>
//               </tr>
//             </thead>
//             <tbody>
//               {payments.map((p, i) => (
//                 <tr key={i} className="border-t">
//                   <td className="p-3">{p.course}</td>
//                   <td className="p-3">₹{p.amount}</td>
//                   <td className="p-3">{p.date}</td>
//                   <td className="p-3">{p.txn}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }
