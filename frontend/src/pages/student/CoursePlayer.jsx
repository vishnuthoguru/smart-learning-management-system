
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { courseContent } from "../../data/courseContent";
import QuizComponent from "../../components/QuizComponent";

export default function CoursePlayer() {

  const { id } = useParams();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);
  const [lessonProgress, setLessonProgress] = useState({});
  const [selectedLesson, setSelectedLesson] = useState(null);

  useEffect(() => {

    const enrolled =
      JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

    const found = enrolled.find((c) => c._id === id);

    if (found) {
      setCourse(found);
      setLessonProgress(found.lessonProgress || {});
      setSelectedLesson(found.currentLesson);
    }

  }, [id, user]);

  const content = courseContent[id];

  if (!content) {
    return <div className="p-10">Course content not found</div>;
  }

  const allLessons = content.sections.flatMap((s) => s.lessons);

  useEffect(() => {

    if (!selectedLesson && allLessons.length > 0) {
      setSelectedLesson(allLessons[0].id);
      saveCurrentLesson(allLessons[0].id);
    }

  }, [allLessons]);

  const currentLesson = allLessons.find((l) => l.id === selectedLesson);


  const saveCurrentLesson = (lessonId) => {

    const enrolled =
      JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

    const updated = enrolled.map((c) =>
      c._id === id ? { ...c, currentLesson: lessonId } : c
    );

    localStorage.setItem(
      `enroll_${user.email}`,
      JSON.stringify(updated)
    );
  };


  const completeLesson = () => {

    const updatedProgress = {
      ...lessonProgress,
      [selectedLesson]: true
    };

    setLessonProgress(updatedProgress);

    const enrolled =
      JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

    const updated = enrolled.map((c) =>
      c._id === id
        ? { ...c, lessonProgress: updatedProgress }
        : c
    );

    localStorage.setItem(
      `enroll_${user.email}`,
      JSON.stringify(updated)
    );

    updateCourseProgress(updatedProgress);
  };


  // const updateCourseProgress = (progress) => {

  //   const total = allLessons.length;
  //   const done = Object.keys(progress).length;

  //   const percent = Math.round((done / total) * 100);

  //   const enrolled =
  //     JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

  //   const updated = enrolled.map((c) =>
  //     c._id === id ? { ...c, progress: percent } : c
  //   );

  //   localStorage.setItem(
  //     `enroll_${user.email}`,
  //     JSON.stringify(updated)
  //   );
  // };

  const updateCourseProgress = (progress) => {

  const totalLessons = allLessons.length;

  const completedLessons = Object.keys(progress).length;

  const percent = Math.round(
    (completedLessons / totalLessons) * 100
  );

  const enrolled =
    JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

  const updated = enrolled.map((course) =>
    course.id === Number(id)
      ? {
          ...course,
          progress: percent
        }
      : course
  );

  localStorage.setItem(
    `enroll_${user.email}`,
    JSON.stringify(updated)
  );

};


  const isLocked = (lessonId) => {

    const index = allLessons.findIndex((l) => l.id === lessonId);

    if (index === 0) return false;

    const previous = allLessons[index - 1].id;

    return !lessonProgress[previous];
  };


  const renderContent = () => {

    if (!currentLesson) return null;

    if (currentLesson.type === "video") {

      return currentLesson.content.includes("youtube")
        ? (
          <iframe
            width="100%"
            height="400"
            src={currentLesson.content.replace("watch?v=", "embed/")}
            allowFullScreen
            className="rounded-lg border"
          />
        )
        : (
          <video controls className="w-full rounded-lg border">
            <source src={currentLesson.content} />
          </video>
        );
    }

    if (currentLesson.type === "pdf") {

      return (
        <iframe
          src={currentLesson.content}
          className="w-full h-96 rounded-lg border"
        />
      );
    }

    if (currentLesson.type === "text") {
      return <p>{currentLesson.content}</p>;
    }

    if (currentLesson.type === "quiz") {

      return (
        <QuizComponent
          lesson={currentLesson}
          courseId={id}
          user={user}
          onPass={completeLesson}
        />
      );
    }

    return <p>No content available</p>;
  };


  return (
    <div className="flex bg-slate-50 min-h-screen">

      {/* LEFT LESSON LIST */}

      <div className="w-80 bg-white border-r p-4">

        <h2 className="font-bold text-lg mb-4">
          {content.title}
        </h2>

        {content.sections.map((sec, i) => (

          <div key={i} className="mb-4">

            <p className="font-semibold">
              {sec.name}
            </p>

            {sec.lessons.map((l) => (

              <div
                key={l.id}
                onClick={() => {

                  if (!isLocked(l.id)) {
                    setSelectedLesson(l.id);
                    saveCurrentLesson(l.id);
                  }

                }}
                className={`p-2 mt-1 rounded cursor-pointer
                ${selectedLesson === l.id ? "bg-blue-100" : ""}
                ${isLocked(l.id) ? "opacity-50 cursor-not-allowed" : ""}`}
              >

                {lessonProgress[l.id] ? "✔ " : "• "}
                {l.title}

              </div>

            ))}

          </div>

        ))}

      </div>


      {/* RIGHT LESSON CONTENT */}

      <div className="flex-1 p-6">

        <h1 className="text-2xl font-bold mb-4">
          {currentLesson?.title}
        </h1>

        <div className="bg-white p-4 rounded-lg shadow">

          {renderContent()}

        </div>

        {currentLesson?.type !== "quiz" &&
          !lessonProgress[selectedLesson] && (

            <button
              onClick={completeLesson}
              className="mt-6 bg-green-500 text-white px-4 py-2 rounded"
            >
              Mark as Completed
            </button>

          )}

      </div>

    </div>
  );
}


// import { useParams } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { courseContent } from "../../data/courseContent";
// import QuizComponent from "../../components/QuizComponent";

// export default function CoursePlayer() {
//   const { id } = useParams();
//   const { user } = useAuth();

//   const [course, setCourse] = useState(null);
//   const [lessonProgress, setLessonProgress] = useState({});
//   const [selectedLesson, setSelectedLesson] = useState(null);

//   useEffect(() => {
//     const enrolled =
//       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];
//     const found = enrolled.find((c) => c.id === Number(id));

//     if (found) {
//       setCourse(found);
//       setLessonProgress(found.lessonProgress || {});
//       setSelectedLesson(found.currentLesson);
//     }
//   }, [id]);

//   const content = courseContent[id];
//   if (!content) return <div>Course content not found.</div>;

//   const allLessons = content.sections.flatMap((s) => s.lessons);

//   useEffect(() => {
//     if (!selectedLesson && allLessons.length > 0) {
//       setSelectedLesson(allLessons[0].id);
//       saveCurrentLesson(allLessons[0].id);
//     }
//   }, [allLessons]);

//   const currentLesson = allLessons.find((l) => l.id === selectedLesson);

//   const saveCurrentLesson = (lessonId) => {
//     const enrolled =
//       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];
//     const updated = enrolled.map((c) =>
//       c.id === Number(id) ? { ...c, currentLesson: lessonId } : c
//     );
//     localStorage.setItem(`enroll_${user.email}`, JSON.stringify(updated));
//   };

//   const completeLesson = () => {
//     const updatedProgress = { ...lessonProgress, [selectedLesson]: true };

//     setLessonProgress(updatedProgress);

//     const enrolled =
//       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];
//     const updated = enrolled.map((c) =>
//       c.id === Number(id)
//         ? { ...c, lessonProgress: updatedProgress }
//         : c
//     );

//     localStorage.setItem(`enroll_${user.email}`, JSON.stringify(updated));
//     updateCourseProgress(updatedProgress);
//   };

//   const updateCourseProgress = (progress) => {
//     const total = allLessons.length;
//     const done = Object.keys(progress).length;
//     const percent = Math.round((done / total) * 100);

//     const enrolled =
//       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];
//     const updated = enrolled.map((c) =>
//       c.id === Number(id) ? { ...c, progress: percent } : c
//     );

//     localStorage.setItem(`enroll_${user.email}`, JSON.stringify(updated));
//   };

//   const isLocked = (lessonId) => {
//     const index = allLessons.findIndex((l) => l.id === lessonId);
//     if (index === 0) return false;

//     const previous = allLessons[index - 1].id;
//     return !lessonProgress[previous];
//   };

//   const renderContent = () => {
//     if (!currentLesson) return null;

//     if (currentLesson.type === "video") {
//       return currentLesson.content.includes("youtube") ? (
//         <iframe
//           width="100%"
//           height="400"
//           src={currentLesson.content.replace("watch?v=", "embed/")}
//           allowFullScreen
//           className="rounded-lg border"
//         ></iframe>
//       ) : (
//         <video controls className="w-full rounded-lg border">
//           <source src={currentLesson.content} />
//         </video>
//       );
//     }

//     if (currentLesson.type === "pdf") {
//       return (
//         <iframe
//           src={currentLesson.content}
//           className="w-full h-96 rounded-lg border"
//         ></iframe>
//       );
//     }

//     if (currentLesson.type === "text") {
//       return <p>{currentLesson.content}</p>;
//     }

//     if (currentLesson.type === "quiz") {
//       return (
//         <QuizComponent
//           lesson={currentLesson}
//           courseId={id}
//           user={user}
//           onPass={completeLesson}
//         />
//       );
//     }

//     return <p>No content available</p>;
//   };

//   return (
//     <div className="flex bg-slate-50 min-h-screen">
//       <div className="w-80 bg-white border-r p-4">
//         <h2 className="font-bold text-lg mb-4">{content.title}</h2>

//         {content.sections.map((sec, i) => (
//           <div key={i} className="mb-4">
//             <p className="font-semibold">{sec.name}</p>

//             {sec.lessons.map((l) => (
//               <div
//                 key={l.id}
//                 onClick={() => {
//                   if (!isLocked(l.id)) {
//                     setSelectedLesson(l.id);
//                     saveCurrentLesson(l.id);
//                   }
//                 }}
//                 className={`p-2 mt-1 rounded cursor-pointer ${
//                   selectedLesson === l.id ? "bg-blue-100" : ""
//                 } ${isLocked(l.id) ? "opacity-50 cursor-not-allowed" : ""}`}
//               >
//                 {lessonProgress[l.id] ? "✔ " : "• "}
//                 {l.title}
//               </div>
//             ))}
//           </div>
//         ))}
//       </div>

//       <div className="flex-1 p-6">
//         <h1 className="text-2xl font-bold mb-4">{currentLesson?.title}</h1>

//         <div className="bg-white p-4 rounded-lg shadow">
//           {renderContent()}
//         </div>

//         {currentLesson?.type !== "quiz" &&
//           !lessonProgress[selectedLesson] && (
//             <button
//               onClick={completeLesson}
//               className="mt-6 bg-green-500 text-white px-4 py-2 rounded"
//             >
//               Mark as Completed
//             </button>
//           )}
//       </div>
//     </div>
//   );
// }

// // // src/pages/student/CoursePlayer.jsx
// // import { useParams } from "react-router-dom";
// // import { useEffect, useState } from "react";
// // import { useAuth } from "../../context/AuthContext";
// // import { courseContent } from "../../data/courseContent";

// // export default function CoursePlayer() {
// //   const { id } = useParams();
// //   const { user } = useAuth();

// //   const [course, setCourse] = useState(null);
// //   const [structure, setStructure] = useState(null);

// //   const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
// //   const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

// //   const [completedLessons, setCompletedLessons] = useState([]);

// //   // Load enrolled course & structure & saved progress
// //   useEffect(() => {
// //     const enrolled =
// //       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];
// //     const found = enrolled.find((c) => c.id === Number(id));
// //     setCourse(found || null);

// //     // Select structure for this course
// //     const content = courseContent[id] || courseContent.default;
// //     setStructure(content);

// //     // Load saved current lesson position
// //     const savedPos =
// //       JSON.parse(localStorage.getItem(`progress_${user.email}_${id}`)) || {
// //         section: 0,
// //         lesson: 0,
// //       };

// //     setCurrentSectionIndex(savedPos.section || 0);
// //     setCurrentLessonIndex(savedPos.lesson || 0);

// //     // Load completed lessons
// //     const savedCompleted =
// //       JSON.parse(localStorage.getItem(`completed_${user.email}_${id}`)) || [];
// //     setCompletedLessons(savedCompleted);
// //   }, [id, user.email]);

// //   if (!course || !structure) {
// //     return (
// //       <div className="p-10 text-center text-slate-600">
// //         Course content not found.
// //       </div>
// //     );
// //   }

// //   const sections = structure.sections;

// //   // Helper: flatten all lessons count for progress
// //   const getTotalLessonsCount = () =>
// //     sections.reduce((sum, sec) => sum + sec.lessons.length, 0);

// //   const getCurrentLesson = () =>
// //     sections[currentSectionIndex].lessons[currentLessonIndex];

// //   const currentLesson = getCurrentLesson();

// //   // Unique key for each lesson for this course+user
// //   const getLessonKey = (lesson) => `${id}-${lesson.id}`;

// //   // Save current section+lesson for "resume"
// //   const saveCurrentPosition = (secIdx, lesIdx) => {
// //     setCurrentSectionIndex(secIdx);
// //     setCurrentLessonIndex(lesIdx);

// //     localStorage.setItem(
// //       `progress_${user.email}_${id}`,
// //       JSON.stringify({ section: secIdx, lesson: lesIdx })
// //     );
// //   };

// //   // Update progress in enroll_{email}
// //   const updateCourseProgress = (completedCount) => {
// //     const total = getTotalLessonsCount();
// //     const percent = Math.min(
// //       100,
// //       Math.floor((completedCount / total) * 100)
// //     );

// //     const enrolled =
// //       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

// //     const updated = enrolled.map((c) => {
// //       if (c.id === Number(id)) {
// //         return { ...c, progress: percent };
// //       }
// //       return c;
// //     });

// //     localStorage.setItem(`enroll_${user.email}`, JSON.stringify(updated));

// //     // If 100% completed → we don't generate certificate here
// //     // Certificate is handled and gated by CertificatePage + MyCourses
// //   };

// //   // Mark current lesson as completed
// //   const markCompleted = () => {
// //     const key = getLessonKey(currentLesson);

// //     if (!completedLessons.includes(key)) {
// //       const updatedCompleted = [...completedLessons, key];
// //       setCompletedLessons(updatedCompleted);

// //       localStorage.setItem(
// //         `completed_${user.email}_${id}`,
// //         JSON.stringify(updatedCompleted)
// //       );

// //       updateCourseProgress(updatedCompleted.length);
// //       alert("✅ Lesson marked as completed!");
// //     }
// //   };

// //   // Navigation helpers
// //   const goToLesson = (secIdx, lesIdx) => {
// //     saveCurrentPosition(secIdx, lesIdx);
// //   };

// //   const goNext = () => {
// //     let secIdx = currentSectionIndex;
// //     let lesIdx = currentLessonIndex;

// //     if (lesIdx < sections[secIdx].lessons.length - 1) {
// //       lesIdx += 1;
// //     } else if (secIdx < sections.length - 1) {
// //       secIdx += 1;
// //       lesIdx = 0;
// //     } else {
// //       // End of course
// //       return;
// //     }

// //     saveCurrentPosition(secIdx, lesIdx);
// //   };

// //   const goPrev = () => {
// //     let secIdx = currentSectionIndex;
// //     let lesIdx = currentLessonIndex;

// //     if (lesIdx > 0) {
// //       lesIdx -= 1;
// //     } else if (secIdx > 0) {
// //       secIdx -= 1;
// //       lesIdx = sections[secIdx].lessons.length - 1;
// //     } else {
// //       return;
// //     }

// //     saveCurrentPosition(secIdx, lesIdx);
// //   };

// //   const isLessonCompleted = (lesson) =>
// //     completedLessons.includes(getLessonKey(lesson));

// //   return (
// //     <div className="min-h-screen flex bg-slate-50">
// //       {/* Sidebar: Sections + Lessons */}
// //       <div className="w-80 bg-white border-r border-slate-200 p-6 overflow-y-auto">
// //         <h2 className="font-semibold text-xl text-slate-800 mb-4">
// //           {course.title}
// //         </h2>

// //         {sections.map((section, secIdx) => (
// //           <div key={secIdx} className="mb-4">
// //             <h3 className="text-sm font-semibold text-slate-600 mb-2">
// //               {section.name}
// //             </h3>
// //             <ul className="space-y-1">
// //               {section.lessons.map((lesson, lesIdx) => (
// //                 <li
// //                   key={lesson.id}
// //                   onClick={() => goToLesson(secIdx, lesIdx)}
// //                   className={`flex items-center justify-between p-2 rounded-lg cursor-pointer text-sm transition ${
// //                     secIdx === currentSectionIndex &&
// //                     lesIdx === currentLessonIndex
// //                       ? "bg-blue-500 text-white"
// //                       : "bg-slate-100 text-slate-700 hover:bg-slate-200"
// //                   }`}
// //                 >
// //                   <span>{lesson.title}</span>
// //                   {isLessonCompleted(lesson) && (
// //                     <span className="text-green-600 font-bold text-xs ml-2">
// //                       ✔
// //                     </span>
// //                   )}
// //                 </li>
// //               ))}
// //             </ul>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Main Content Viewer */}
// //       <div className="flex-1 p-10">
// //         <h1 className="text-2xl font-semibold text-slate-800 mb-4">
// //           {currentLesson.title}
// //         </h1>

// //         <div className="bg-white p-6 rounded-xl shadow border border-slate-200">
// //           {/* VIDEO LESSON */}
// //           {currentLesson.type === "video" && (
// //             <video
// //               controls
// //               className="w-full rounded-lg"
// //               src={currentLesson.content}
// //             />
// //           )}

// //           {/* TEXT LESSON */}
// //           {currentLesson.type === "text" && (
// //             <p className="text-slate-700 leading-relaxed whitespace-pre-line">
// //               {currentLesson.content}
// //             </p>
// //           )}

// //           {/* PDF LESSON */}
// //           {currentLesson.type === "pdf" && (
// //             <iframe
// //               src={currentLesson.content}
// //               className="w-full h-[500px] border rounded-lg"
// //               title="PDF Viewer"
// //             ></iframe>
// //           )}

// //           {/* QUIZ placeholder – we will enhance later */}
// //           {currentLesson.type === "quiz" && (
// //             <p className="text-slate-700">
// //               (Quiz UI will be implemented in the next step.)
// //             </p>
// //           )}
// //         </div>

// //         {/* Actions */}
// //         <div className="flex gap-4 mt-6">
// //           <button
// //             onClick={goPrev}
// //             disabled={
// //               currentSectionIndex === 0 && currentLessonIndex === 0
// //             }
// //             className="px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300 disabled:opacity-40"
// //           >
// //             ← Previous
// //           </button>

// //           <button
// //             onClick={markCompleted}
// //             className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
// //           >
// //             Mark as Completed ✔
// //           </button>

// //           <button
// //             onClick={goNext}
// //             disabled={
// //               currentSectionIndex === sections.length - 1 &&
// //               currentLessonIndex ===
// //                 sections[sections.length - 1].lessons.length - 1
// //             }
// //             className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-40"
// //           >
// //             Next →
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // import { useParams } from "react-router-dom";
// // // import { useEffect, useState } from "react";
// // // import { useAuth } from "../../context/AuthContext";

// // // export default function CoursePlayer() {
// // //   const { id } = useParams();
// // //   const { user } = useAuth();

// // //   const [course, setCourse] = useState(null);
// // //   const [currentLesson, setCurrentLesson] = useState(0);
// // //   const [completedLessons, setCompletedLessons] = useState([]);

// // //   // Dummy lesson data – later you can make it course-specific
// // //   const lessons = [
// // //     {
// // //       title: "Introduction to the Course",
// // //       type: "video",
// // //       content: "https://www.w3schools.com/html/mov_bbb.mp4",
// // //     },
// // //     {
// // //       title: "Understanding the Basics",
// // //       type: "text",
// // //       content:
// // //         "This lesson explains the fundamental concepts in detail. You will learn definitions, examples and real-world use cases.",
// // //     },
// // //     {
// // //       title: "Downloadable PDF Notes",
// // //       type: "pdf",
// // //       content:
// // //         "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
// // //     },
// // //     {
// // //       title: "Practice Exercise",
// // //       type: "text",
// // //       content: "Solve the following exercises to reinforce your learning.",
// // //     },
// // //     {
// // //       title: "Final Video Summary",
// // //       type: "video",
// // //       content: "https://www.w3schools.com/html/mov_bbb.mp4",
// // //     },
// // //   ];

// // //   useEffect(() => {
// // //     const enrolled =
// // //       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];
// // //     const found = enrolled.find((c) => c.id === Number(id));
// // //     setCourse(found);

// // //     const savedLesson =
// // //       JSON.parse(localStorage.getItem(`progress_${user.email}_${id}`)) || 0;
// // //     setCurrentLesson(savedLesson);

// // //     const savedCompleted =
// // //       JSON.parse(localStorage.getItem(`completed_${user.email}_${id}`)) || [];
// // //     setCompletedLessons(savedCompleted);
// // //   }, [id, user.email]);

// // //   if (!course) return <div className="p-10 text-center">Course not found.</div>;

// // //   const updateCourseProgress = (completedCount) => {
// // //     const percent = Math.min(
// // //       100,
// // //       Math.floor((completedCount / lessons.length) * 100)
// // //     );

// // //     const enrolled =
// // //       JSON.parse(localStorage.getItem(`enroll_${user.email}`)) || [];

// // //     const updated = enrolled.map((c) => {
// // //       if (c.id === Number(id)) {
// // //         return { ...c, progress: percent };
// // //       }
// // //       return c;
// // //     });

// // //     localStorage.setItem(`enroll_${user.email}`, JSON.stringify(updated));

// // //     // If completed all lessons → create certificate info
// // //     if (percent === 100) {
// // //       const certKey = `certificate_${user.email}_${id}`;
// // //       const existing = JSON.parse(localStorage.getItem(certKey));
// // //       if (!existing) {
// // //         const certificateId = `CERT-${id}-${Date.now()}`;
// // //         const issuedAt = new Date().toISOString();
// // //         localStorage.setItem(
// // //           certKey,
// // //           JSON.stringify({ certificateId, issuedAt })
// // //         );
// // //         alert("🎉 Course completed! Your certificate is now available.");
// // //       }
// // //     }
// // //   };

// // //   const saveCurrentLesson = (index) => {
// // //     setCurrentLesson(index);
// // //     localStorage.setItem(
// // //       `progress_${user.email}_${id}`,
// // //       JSON.stringify(index)
// // //     );
// // //   };

// // //   const markCompleted = () => {
// // //     if (!completedLessons.includes(currentLesson)) {
// // //       const updatedCompleted = [...completedLessons, currentLesson];
// // //       setCompletedLessons(updatedCompleted);

// // //       localStorage.setItem(
// // //         `completed_${user.email}_${id}`,
// // //         JSON.stringify(updatedCompleted)
// // //       );

// // //       updateCourseProgress(updatedCompleted.length);
// // //       alert("Lesson marked as completed!");
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen flex bg-slate-50">
// // //       {/* Sidebar */}
// // //       <div className="w-72 bg-white border-r border-slate-200 p-6">
// // //         <h2 className="font-semibold text-xl text-slate-800 mb-5">
// // //           {course.title}
// // //         </h2>

// // //         <ul className="space-y-2">
// // //           {lessons.map((lesson, index) => (
// // //             <li
// // //               key={index}
// // //               onClick={() => saveCurrentLesson(index)}
// // //               className={`p-3 rounded-lg cursor-pointer flex justify-between items-center transition ${
// // //                 index === currentLesson
// // //                   ? "bg-blue-500 text-white"
// // //                   : "bg-slate-100 hover:bg-slate-200 text-slate-700"
// // //               }`}
// // //             >
// // //               {lesson.title}
// // //               {completedLessons.includes(index) && (
// // //                 <span className="text-green-600 font-bold">✔</span>
// // //               )}
// // //             </li>
// // //           ))}
// // //         </ul>
// // //       </div>

// // //       {/* Main content */}
// // //       <div className="flex-1 p-10">
// // //         <h1 className="text-2xl font-semibold text-slate-800 mb-4">
// // //           {lessons[currentLesson].title}
// // //         </h1>

// // //         <div className="bg-white p-6 rounded-xl shadow border border-slate-200">
// // //           {lessons[currentLesson].type === "video" && (
// // //             <video
// // //               controls
// // //               className="w-full rounded-lg"
// // //               src={lessons[currentLesson].content}
// // //             />
// // //           )}

// // //           {lessons[currentLesson].type === "text" && (
// // //             <p className="text-slate-700 leading-relaxed">
// // //               {lessons[currentLesson].content}
// // //             </p>
// // //           )}

// // //           {lessons[currentLesson].type === "pdf" && (
// // //             <iframe
// // //               src={lessons[currentLesson].content}
// // //               className="w-full h-[500px] border rounded-lg"
// // //               title="PDF Viewer"
// // //             ></iframe>
// // //           )}
// // //         </div>

// // //         <div className="flex gap-4 mt-6">
// // //           <button
// // //             disabled={currentLesson === 0}
// // //             onClick={() => saveCurrentLesson(currentLesson - 1)}
// // //             className="px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300 disabled:opacity-40"
// // //           >
// // //             ← Previous
// // //           </button>

// // //           <button
// // //             onClick={markCompleted}
// // //             className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
// // //           >
// // //             Mark as Completed ✔
// // //           </button>

// // //           <button
// // //             disabled={currentLesson === lessons.length - 1}
// // //             onClick={() => saveCurrentLesson(currentLesson + 1)}
// // //             className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-40"
// // //           >
// // //             Next →
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }



