// src/utils/generateCertificate.js

import jsPDF from "jspdf";
import "jspdf-autotable";
import QRCode from "qrcode";

export async function generateCertificatePDF({ studentName, courseTitle, completionDate, score }) {
  const doc = new jsPDF("landscape", "pt", "a4");

  // Gradient background
  const gradient = doc.context2d.createLinearGradient(0, 0, 842, 595);
  gradient.addColorStop(0, "#a1c4fd");
  gradient.addColorStop(1, "#c2e9fb");
  doc.context2d.fillStyle = gradient;
  doc.context2d.fillRect(0, 0, 842, 595);

  // Elegant border
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(8);
  doc.rect(20, 20, 802, 555);

  // Certificate Title
  doc.setFont("Times", "bold");
  doc.setFontSize(48);
  doc.setTextColor("#123456");
  doc.text("Certificate of Completion", 421, 120, { align: "center" });

  // Subtitle
  doc.setFontSize(20);
  doc.setTextColor("#222");
  doc.text("This is to certify that", 421, 170, { align: "center" });

  // Student Name
  doc.setFontSize(40);
  doc.setTextColor("#0a3d62");
  doc.text(studentName, 421, 230, { align: "center" });

  // Course Title
  doc.setFontSize(20);
  doc.setTextColor("#333");
  doc.text("has successfully completed the course", 421, 280, { align: "center" });

  doc.setFontSize(30);
  doc.setTextColor("#1B1464");
  doc.text(courseTitle, 421, 330, { align: "center" });

  // Score
  doc.setFontSize(18);
  doc.setTextColor("#444");
  doc.text(`Final Score: ${score}%`, 421, 370, { align: "center" });

  // Completion Date
  doc.text(`Completion Date: ${completionDate}`, 421, 400, { align: "center" });

  // Signature Line
  doc.setLineWidth(1);
  doc.line(600, 470, 780, 470);
  doc.text("Course Instructor", 690, 495, { align: "center" });

  // QR Code Generation
  const qrData = `Student: ${studentName}\nCourse: ${courseTitle}\nScore: ${score}%\nDate: ${completionDate}`;
  const qrImage = await QRCode.toDataURL(qrData);

  // Insert QR Code
  doc.addImage(qrImage, "PNG", 60, 430, 120, 120);

  // Footer
  doc.setFontSize(14);
  doc.setTextColor("#555");
  doc.text("Verified & Issued by Your LMS Platform", 421, 560, { align: "center" });

  // Save
  doc.save(`${studentName}_Certificate_${courseTitle}.pdf`);
}
