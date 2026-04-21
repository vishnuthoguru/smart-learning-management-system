
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";

export default function CertificatePage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [certData, setCertData] = useState(null);

  useEffect(() => {
    if (!user) return;

    const enrolled =
      JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

    const found = enrolled.find((c) => c.id === Number(id));
    setCourse(found);

    const certKey = `certificate_${user.email}_${id}`;
    let cert = JSON.parse(localStorage.getItem(certKey));

    if (!cert) {
      cert = {
        certificateId: `CERT-${id}-${Date.now()}`,
        issuedAt: new Date().toLocaleDateString(),
      };
      localStorage.setItem(certKey, JSON.stringify(cert));
    }

    setCertData(cert);
  }, [id, user]);

  if (!course || !certData) {
    return <div className="p-10 text-center">Loading certificate...</div>;
  }

//   // ✅ SAME STYLE AS PAYMENT RECEIPT (100% DOWNLOAD)
//   // const downloadCertificatePDF = () => {
//   //   const doc = new jsPDF("landscape", "mm", "a4");

//   //   // HEADER
//   //   doc.setFillColor(79, 70, 229); // indigo
//   //   doc.rect(0, 0, 297, 40, "F");

//   //   doc.setTextColor(255, 255, 255);
//   //   doc.setFontSize(28);
//   //   doc.text("Certificate of Completion", 80, 25);

//   //   // BODY BOX
//   //   doc.setTextColor(0, 0, 0);
//   //   doc.setFillColor(245, 245, 245);
//   //   doc.roundedRect(20, 55, 255, 120, 8, 8, "F");

//   //   doc.setFontSize(16);
//   //   doc.text("This is to certify that", 110, 80);

//   //   doc.setFontSize(26);
//   //   doc.setTextColor(30, 30, 30);
//   //   doc.text(user.name || user.email, 80, 100);

//   //   doc.setFontSize(16);
//   //   doc.text("has successfully completed the course", 90, 120);

//   //   doc.setFontSize(22);
//   //   doc.setTextColor(79, 70, 229);
//   //   doc.text(course.title, 80, 140);

//   //   doc.setFontSize(14);
//   //   doc.setTextColor(60, 60, 60);
//   //   doc.text(`Instructor: ${course.instructor}`, 90, 155);
//   //   doc.text(`Completion Date: ${certData.issuedAt}`, 95, 165);

//   //   // FOOTER
//   //   doc.setFontSize(12);
//   //   doc.text(`Certificate ID: ${certData.certificateId}`, 30, 190);
//   //   doc.text("Issued by: LMS Learning Platform", 200, 190);

//   //   doc.save(`${course.title}-Certificate.pdf`);
//   // };
  const downloadCertificatePDF = () => {
  const doc = new jsPDF("landscape", "mm", "a4");

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  /* =============================
     BACKGROUND (Light Cream)
  ============================== */
  doc.setFillColor(252, 248, 240); // light certificate cream
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  /* =============================
     BORDER
  ============================== */
  doc.setDrawColor(180, 140, 70); // gold-like border
  doc.setLineWidth(3);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  doc.setLineWidth(0.5);
  doc.rect(15, 15, pageWidth - 30, pageHeight - 30);

  /* =============================
     TITLE
  ============================== */
  doc.setFont("times", "bold");
  doc.setFontSize(34);
  doc.setTextColor(60, 60, 60);
  doc.text("Certificate of Completion", pageWidth / 2, 45, {
    align: "center",
  });

  /* =============================
     SUBTITLE
  ============================== */
  doc.setFont("times", "normal");
  doc.setFontSize(16);
  doc.text("This is to certify that", pageWidth / 2, 65, {
    align: "center",
  });

  /* =============================
     STUDENT NAME
  ============================== */
  doc.setFont("times", "bold");
  doc.setFontSize(28);
  doc.setTextColor(40, 40, 40);
  doc.text(user.name || user.email, pageWidth / 2, 90, {
    align: "center",
  });

  /* =============================
     COURSE TEXT
  ============================== */
  doc.setFont("times", "normal");
  doc.setFontSize(16);
  doc.text(
    "has successfully completed the certified course",
    pageWidth / 2,
    110,
    { align: "center" }
  );

  /* =============================
     COURSE NAME
  ============================== */
  doc.setFont("times", "bold");
  doc.setFontSize(24);
  doc.setTextColor(75, 85, 180); // soft indigo
  doc.text(course.title, pageWidth / 2, 130, {
    align: "center",
  });

  /* =============================
     DETAILS
  ============================== */
  doc.setFontSize(14);
  doc.setTextColor(80, 80, 80);
  doc.text(
    `Instructor: ${course.instructor}`,
    pageWidth / 2,
    150,
    { align: "center" }
  );

  doc.text(
    `Date of Completion: ${certData.issuedAt}`,
    pageWidth / 2,
    162,
    { align: "center" }
  );

  /* =============================
     SIGNATURE AREA
  ============================== */
  doc.setLineWidth(0.5);
  doc.line(60, 185, 130, 185); // left signature
  doc.line(pageWidth - 130, 185, pageWidth - 60, 185); // right signature

  doc.setFontSize(12);
  doc.text("Course Instructor", 95, 192, { align: "center" });
  doc.text("Authorized Signature", pageWidth - 95, 192, {
    align: "center",
  });

  /* =============================
     FOOTER
  ============================== */
  doc.setFontSize(11);
  doc.setTextColor(100, 100, 100);
  doc.text(
    `Certificate ID: ${certData.certificateId}`,
    25,
    pageHeight - 25
  );

  doc.text(
    "Issued by LMS Learning Platform",
    pageWidth - 25,
    pageHeight - 25,
    { align: "right" }
  );

  /* =============================
     SAVE
  ============================== */
  doc.save(`${course.title}-Certificate.pdf`);
};



  return (
    <div className="min-h-screen bg-linear-to-br from-yellow-50 to-amber-50 flex flex-col items-center justify-center px-4">
      <div className="bg-white p-10 rounded-2xl shadow-lg max-w-xl text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">
          🎓 Certificate Ready
        </h1>

        <p className="text-slate-600 mb-6">
          Congratulations! You have completed the course.
        </p>

        <p className="font-semibold text-lg text-indigo-600 mb-2">
          {course.title}
        </p>

        <p className="text-sm text-slate-500 mb-6">
          Instructor: {course.instructor}
        </p>

        <button
          onClick={downloadCertificatePDF}
          className="px-6 py-3 bg-emerald-500 text-white rounded-xl text-lg hover:bg-emerald-600 transition"
        >
          ⬇ Download Certificate (PDF)
        </button>
      </div>
    </div>
  );
}


// // import { useParams } from "react-router-dom";
// // import { useAuth } from "../../context/AuthContext";
// // import { useEffect, useRef, useState } from "react";
// // import jsPDF from "jspdf";
// // import html2canvas from "html2canvas";

// //  export default function CertificatePage() {
// //   const { id } = useParams();
// //   const { user } = useAuth();
// //   const [course, setCourse] = useState(null);
// //   const [certData, setCertData] = useState(null);

// //   const certRef = useRef(null);

// //   useEffect(() => {
// //     const enrolled =
// //       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

// //     const found = enrolled.find((c) => c.id === Number(id));
// //     setCourse(found);

// //     const certKey = `certificate_${user.email}_${id}`;
// //     let cert = JSON.parse(localStorage.getItem(certKey));

// //     if (!cert) {
// //       cert = {
// //         certificateId: `CERT-${id}-${Date.now()}`,
// //         issuedAt: new Date().toISOString(),
// //       };
// //       localStorage.setItem(certKey, JSON.stringify(cert));
// //     }

// //     setCertData(cert);
// //   }, [id, user.email]);

// //   if (!course || !certData)
// //     return (
// //       <div className="p-10 text-center text-slate-600">
// //         Loading certificate...
// //       </div>
// //     );

// //   // ⭐ 100% Working PDF Download Function
// //   const downloadPDF = async () => {
// //     const input = certRef.current;

// //     // Step 1: Convert certificate HTML → Canvas
// //     const canvas = await html2canvas(input, {
// //       scale: 4,
// //       useCORS: true,
// //       backgroundColor: "#ffffff",
// //     });

// //     const imgData = canvas.toDataURL("image/jpeg", 1.0);

// //     // Step 2: Create A4 landscape PDF
// //     const pdf = new jsPDF("landscape", "mm", "a4");

// //     const pdfWidth = pdf.internal.pageSize.getWidth();
// //     const pdfHeight = pdf.internal.pageSize.getHeight();

// //     // Step 3: Add image to PDF
// //     pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);

// //     const fileName = `${course.title}-certificate.pdf`;

// //     // Step 4: Main download method
// //     pdf.save(fileName);

// //     // Step 5: Fallback (in case browser blocks download)
// //     const blob = pdf.output("blob");
// //     const link = document.createElement("a");
// //     link.href = URL.createObjectURL(blob);
// //     link.download = fileName;
// //     document.body.appendChild(link);
// //     link.click();
// //     document.body.removeChild(link);

// //     alert("🎉 Certificate downloaded successfully!");
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-slate-50 flex flex-col items-center py-10 px-4">
// //       {/* Certificate Box */}
// //       <div
// //         ref={certRef}
// //         className="w-full max-w-4xl bg-white border-[8px] border-yellow-500 rounded-3xl shadow-xl px-12 py-10 text-center"
// //       >
// //         <h1 className="text-4xl font-bold text-slate-900 tracking-wide mb-2">
// //           Certificate of Completion
// //         </h1>

// //         <p className="text-slate-600 text-lg mb-4">This certifies that</p>

// //         <p className="text-3xl font-semibold text-slate-900 mb-3">
// //           {user.name}
// //         </p>

// //         <p className="text-slate-600 text-lg mb-4">
// //           has successfully completed the course
// //         </p>

// //         <p className="text-2xl font-semibold text-indigo-700 mb-4">
// //           {course.title}
// //         </p>

// //         <p className="text-slate-600 mb-4">
// //           Instructor: <span className="font-medium">{course.instructor}</span>
// //         </p>

// //         <p className="text-slate-600 mb-8">
// //           Date of Completion:{" "}
// //           <span className="font-medium">
// //             {new Date(certData.issuedAt).toLocaleDateString()}
// //           </span>
// //         </p>

// //         <div className="flex justify-between mt-10 text-sm text-slate-500 px-10">
// //           <div>
// //             <p className="font-semibold">Certificate ID</p>
// //             <p>{certData.certificateId}</p>
// //           </div>
// //           <div>
// //             <p className="font-semibold">Signed by</p>
// //             <p>LMS Learning Platform</p>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Download Button */}
// //       <button
// //         onClick={downloadPDF}
// //         className="mt-10 px-6 py-3 bg-emerald-500 text-white rounded-xl shadow hover:bg-emerald-600 transition text-lg"
// //       >
// //         ⬇ Download Certificate as PDF
// //       </button>
// //     </div>
// //   );
// // }

