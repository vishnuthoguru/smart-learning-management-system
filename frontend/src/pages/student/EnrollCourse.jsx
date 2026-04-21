
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import jsPDF from "jspdf";

export default function EnrollCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);

  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upi, setUpi] = useState("");

  const allCourses = JSON.parse(localStorage.getItem("all_courses")) || [];

  useEffect(() => {
    const found = allCourses.find((c) => c.id === Number(id));
    setCourse(found);
  }, [id]);

  if (!course) {
    return <div className="p-10 text-center text-slate-600">Loading...</div>;
  }
const generatePDF = () => {
  const doc = new jsPDF();

  const transactionId = "TXN" + Date.now();
  const date = new Date().toLocaleString();

  // 🎨 HEADER BACKGROUND
  doc.setFillColor(70, 130, 180); // steel blue
  doc.rect(0, 0, 220, 30, "F");

  // 🎓 Title on Header
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text("Payment Receipt", 80, 20);

  // Reset text color
  doc.setTextColor(0, 0, 0);

  // 📌 RECEIPT BOX
  doc.setFontSize(14);
  doc.setFillColor(240, 240, 240);
  doc.roundedRect(10, 40, 190, 115, 5, 5, "F");

  // Section Title
  doc.setFontSize(16);
  doc.setTextColor(30, 30, 30);
  doc.text("Receipt Details", 15, 55);

  doc.setFontSize(12);
  doc.setTextColor(60, 60, 60);

  // Student details
  doc.text(`Student Name: ${name}`, 15, 70);
  doc.text(`Email: ${user.email}`, 15, 80);

  // Course details
  doc.text(`Course Name: ${course.title}`, 15, 95);
  doc.text(`Course ID: ${course.id}`, 15, 105);
  doc.text(`Instructor: ${course.instructor}`, 15, 115);

  // Transaction details
  doc.text(`Transaction ID: ${transactionId}`, 15, 130);
  doc.text(`Date: ${date}`, 15, 140);
  doc.text(`Payment Method: Card / UPI`, 15, 150);

  // 💰 PRICE BOX — Beautiful Highlight
  doc.setFillColor(34, 197, 94); // green500
  doc.roundedRect(15, 160, 180, 25, 5, 5, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text(`Total Paid: ₹499`, 80, 177);

  // Footer
  doc.setFontSize(10);
  doc.setTextColor(120, 120, 120);
  doc.text(
    "This is a computer-generated invoice. No signature is required.",
    40,
    200
  );

  doc.save(`${course.title}-Receipt.pdf`);
};


  // 🔥 COMPLETE PAYMENT PROCESS
//   const handlePayment = () => {
//     if (!name || !card || !expiry || !cvv) {
//       alert("⚠ Please fill all required payment details.");
//       return;
//     }

//     if (card.length < 12) {
//       alert("⚠ Invalid card number");
//       return;
//     }

//     if (cvv.length !== 3) {
//       alert("⚠ CVV must be 3 digits");
//       return;
//     }

//     // Already enrolled check
//     const enrolled =
//       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

//     if (enrolled.some((c) => c.id === course.id)) {
//       alert("⚠ You are already enrolled in this course!");
//       return navigate("/student/my-courses");
//     }

//     // Add new enrollment
// const newEnrollment = [
//   ...enrolled,
//   {
//     ...course,
//     progress: 0,
//     lessonProgress: {},       // store completed lessons
//     currentLesson: null,      // for continue learning
//     certificateUnlocked: false
//   }
// ];

// localStorage.setItem(
//   `enroll_${user.email}`,
//   JSON.stringify(newEnrollment)
// );


//     // Generate BILL PDF
//     generatePDF();

//     alert("🎉 Payment Successful! Receipt Downloaded.");

//     navigate("/student/my-courses");
//   };
const handlePayment = () => {
  if (!name || !card || !expiry || !cvv) {
    alert("⚠ Please fill all required payment details.");
    return;
  }

  const enrolled =
    JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

  if (enrolled.some((c) => c.id === course.id)) {
    alert("⚠ You are already enrolled in this course!");
    navigate("/student/my-courses");
    return;
  }

  // ✅ ENROLL COURSE
  const updatedEnrollments = [
    ...enrolled,
    {
      ...course,
      progress: 0,
      lessonProgress: {},
      currentLesson: null,
      certificateUnlocked: false,
    },
  ];

  localStorage.setItem(
    `enroll_${user.email}`,
    JSON.stringify(updatedEnrollments)
  );

  // ✅ PAYMENT SAVE (VERY IMPORTANT)
  const transactionId = "TXN" + Date.now();

  const paymentKey = `payments_${user.email}`;
  const existingPayments =
    JSON.parse(localStorage.getItem(paymentKey)) || [];

  const newPayment = {
    courseId: course.id,
    course: course.title,
    amount: 499,
    date: new Date().toLocaleString(),
    txn: transactionId,
  };

  const updatedPayments = [...existingPayments, newPayment];

  localStorage.setItem(paymentKey, JSON.stringify(updatedPayments));

  console.log("✅ Payment saved:", updatedPayments); // DEBUG LOG

  // 📄 Generate receipt
  generatePDF(transactionId);

  alert("🎉 Payment Successful! Receipt downloaded.");

  navigate("/student/my-courses");
};


  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-emerald-50 to-slate-50">
      <div className="max-w-3xl mx-auto px-4 py-10">

        <h1 className="text-3xl font-semibold text-slate-800">
          Confirm Enrollment
        </h1>

        <div className="mt-8 bg-white p-6 rounded-2xl shadow border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">
            {course.title}
          </h2>

          <p className="text-slate-600 mt-1">
            Instructor: {course.instructor}
          </p>

          <div className="mt-4 space-y-2 text-slate-700">
            <p>📘 Category: {course.category}</p>
            <p>🎯 Difficulty: {course.difficulty}</p>
            <p>⏳ Duration: 4 Weeks</p>
            <p>💰 Price: ₹499</p>
          </div>
        </div>

        {/* Payment Box */}
        <div className="mt-8 bg-white p-6 rounded-2xl shadow border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">
            Payment Details
          </h2>

          <label className="block mb-1 text-slate-700">Name on Card *</label>
          <input
            type="text"
            className="w-full mb-4 px-4 py-2 rounded-lg border border-slate-300 bg-slate-50"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="block mb-1 text-slate-700">Card Number *</label>
          <input
            type="text"
            className="w-full mb-4 px-4 py-2 rounded-lg border border-slate-300 bg-slate-50"
            placeholder="1234 5678 9012"
            value={card}
            onChange={(e) => setCard(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-slate-700">Expiry *</label>
              <input
                type="text"
                className="w-full mb-4 px-4 py-2 rounded-lg border border-slate-300 bg-slate-50"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-700">CVV *</label>
              <input
                type="password"
                className="w-full mb-4 px-4 py-2 rounded-lg border border-slate-300 bg-slate-50"
                placeholder="123"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
              />
            </div>
          </div>

          <label className="block mb-1 text-slate-700">
            UPI / Wallet (Optional)
          </label>
          <input
            type="text"
            className="w-full mb-6 px-4 py-2 rounded-lg border border-slate-300 bg-slate-50"
            placeholder="yourupi@bank"
            value={upi}
            onChange={(e) => setUpi(e.target.value)}
          />

          <button
            onClick={handlePayment}
            className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl text-lg font-semibold"
          >
            Pay ₹499 & Download Receipt
          </button>
        </div>
      </div>
    </div>
  );
}


