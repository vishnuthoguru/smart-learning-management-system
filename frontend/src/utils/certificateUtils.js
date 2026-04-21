

export function unlockCertificate(courseId, email) {
  localStorage.setItem(`certificate_${email}_${courseId}`, "true");
}

export function hasCertificate(courseId, email) {
  return localStorage.getItem(`certificate_${email}_${courseId}`) === "true";
}

export function getAllCertificates(email) {

  const certs = [];

  for (let key in localStorage) {

    if (key.startsWith(`certificate_${email}_`)) {

      const courseId = key.split("_")[2];

      certs.push(courseId);

    }

  }

  return certs;

}
// // src/utils/certificateUtils.js
// export function unlockCertificate(courseId, email) {
//   localStorage.setItem(`certificate_${email}_${courseId}`, "true");
// }

// export function hasCertificate(courseId, email) {
//   return localStorage.getItem(`certificate_${email}_${courseId}`) === "true";
// }

// export function getAllCertificates(email) {
//   const certs = [];

//   for (let key in localStorage) {
//     if (key.startsWith(`certificate_${email}_`)) {
//       const courseId = key.split("_")[2];
//       certs.push(Number(courseId));
//     }
//   }

//   return certs;
// }
