import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function CreateCourse() {

  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [description, setDescription] = useState("");

  const createCourse = () => {

    if (!title || !category || !difficulty) {
      alert("Please fill all fields");
      return;
    }

    const courses =
      JSON.parse(localStorage.getItem("all_courses")) || [];

    const newCourse = {
      id: Date.now(),
      title,
      category,
      difficulty,
      instructor: user.name,
      instructorEmail: user.email,

      thumbnail:
        thumbnail ||
        "https://img.freepik.com/free-vector/online-learning-concept-illustration_114360-5594.jpg",

      description:
        description ||
        "This is a course created by instructor. Students will learn important concepts and complete quizzes to earn certificate.",

      learn: [
        "Understand basic concepts",
        "Learn through practical examples",
        "Practice quizzes",
        "Complete course and earn certificate"
      ],

      requirements: [
        "Basic computer knowledge",
        "Internet connection"
      ],

      syllabus: [
        {
          section: "Introduction",
          lessons: ["Course Overview", "Getting Started"]
        },
        {
          section: "Core Learning",
          lessons: ["Topic 1", "Topic 2", "Topic 3"]
        }
      ]
    };

    const updatedCourses = [...courses, newCourse];

    localStorage.setItem(
      "all_courses",
      JSON.stringify(updatedCourses)
    );

    alert("Course Created Successfully");

    navigate("/instructor/my-courses");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-slate-50 p-8">

      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6">

        <h1 className="text-2xl font-semibold mb-6">
          ➕ Create New Course
        </h1>

        <label className="block mb-1">Course Title</label>

        <input
          className="border w-full px-4 py-2 rounded mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="block mb-1">Category</label>

        <input
          className="border w-full px-4 py-2 rounded mb-4"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <label className="block mb-1">Difficulty</label>

        <select
          className="border w-full px-4 py-2 rounded mb-4"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="">Select Difficulty</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <label className="block mb-1">Thumbnail URL</label>

        <input
          className="border w-full px-4 py-2 rounded mb-4"
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
        />

        <label className="block mb-1">Description</label>

        <textarea
          className="border w-full px-4 py-2 rounded mb-6"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={createCourse}
          className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
        >
          Create Course
        </button>

      </div>

    </div>
  );
}
// import { useState } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function CreateCourse() {

//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState("");
//   const [category, setCategory] = useState("");
//   const [difficulty, setDifficulty] = useState("");
//   const [thumbnail, setThumbnail] = useState("");
//   const [description, setDescription] = useState("");

//   const createCourse = () => {

//     if (!title || !category || !difficulty) {
//       alert("Please fill all required fields");
//       return;
//     }

//     const courses =
//       JSON.parse(localStorage.getItem("all_courses")) || [];

//     const newCourse = {
//       id: Date.now(),
//       title,
//       category,
//       difficulty,
//       instructor: user.name,
//       instructorEmail: user.email,
//       thumbnail:
//         thumbnail ||
//         "https://img.freepik.com/free-vector/online-learning-concept-illustration_114360-5594.jpg",
//       description:
//         description ||
//         "This course was created by the instructor.",
//     };

//     const updatedCourses = [...courses, newCourse];

//     localStorage.setItem(
//       "all_courses",
//       JSON.stringify(updatedCourses)
//     );

//     alert("Course created successfully!");

//     navigate("/instructor/my-courses");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-50 to-slate-50 p-8">

//       <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6">

//         <h1 className="text-2xl font-semibold mb-6">
//           ➕ Create New Course
//         </h1>

//         {/* Title */}
//         <label className="block text-sm mb-1">
//           Course Title *
//         </label>

//         <input
//           className="border w-full px-4 py-2 rounded mb-4"
//           placeholder="Enter course title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         {/* Category */}
//         <label className="block text-sm mb-1">
//           Category *
//         </label>

//         <input
//           className="border w-full px-4 py-2 rounded mb-4"
//           placeholder="Programming / Web / AI"
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//         />

//         {/* Difficulty */}
//         <label className="block text-sm mb-1">
//           Difficulty *
//         </label>

//         <select
//           className="border w-full px-4 py-2 rounded mb-4"
//           value={difficulty}
//           onChange={(e) => setDifficulty(e.target.value)}
//         >
//           <option value="">Select difficulty</option>
//           <option value="Beginner">Beginner</option>
//           <option value="Intermediate">Intermediate</option>
//           <option value="Advanced">Advanced</option>
//         </select>

//         {/* Thumbnail */}
//         <label className="block text-sm mb-1">
//           Course Image URL
//         </label>

//         <input
//           className="border w-full px-4 py-2 rounded mb-4"
//           placeholder="Paste image URL"
//           value={thumbnail}
//           onChange={(e) => setThumbnail(e.target.value)}
//         />

//         {/* Description */}
//         <label className="block text-sm mb-1">
//           Description
//         </label>

//         <textarea
//           className="border w-full px-4 py-2 rounded mb-6"
//           placeholder="Write course description"
//           rows="4"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />

//         <button
//           onClick={createCourse}
//           className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
//         >
//           Create Course
//         </button>

//       </div>

//     </div>
//   );
// }
// // import { useState } from "react";
// // import { useAuth } from "../../context/AuthContext";
// // import { useNavigate } from "react-router-dom";

// // export default function CreateCourse() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();

// //   const [form, setForm] = useState({
// //     title: "",
// //     category: "Programming",
// //     difficulty: "Beginner",
// //     thumbnail: "",
// //     description: "",
// //     price: 499,
// //   });

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const createCourse = () => {
// //     if (!form.title || !form.thumbnail || !form.description) {
// //       return alert("⚠ Please fill all required fields");
// //     }

// //     const courses =
// //       JSON.parse(localStorage.getItem("all_courses")) || [];

// //     const newCourse = {
// //       id: Date.now(),
// //       title: form.title,
// //       category: form.category,
// //       difficulty: form.difficulty,
// //       instructor: user.name,
// //       instructorEmail: user.email,
// //       thumbnail: form.thumbnail,
// //       description: form.description,
// //       price: form.price,
// //       published: true,
// //     };

// //     courses.push(newCourse);
// //     //localStorage.setItem("all_courses", JSON.stringify(courses));
// //     //khasim changed
// //     const createCourse = async () => {
// //   const res = await fetch("http://localhost:5000/api/courses", {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json"
// //     },
// //     body: JSON.stringify(form)
// //   });

// //   if (res.ok) {
// //     alert("Course created successfully");
// //     navigate("/instructor/my-courses");
// //   }
// // };
// // // update the createCourse function to send data to backend above

// //     alert("✅ Course created successfully!");
// //     navigate("/instructor/my-courses");
// //   };

// //   return (
// //     <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow">
// //       <h1 className="text-2xl font-semibold mb-6">➕ Create New Course</h1>

// //       <input
// //         name="title"
// //         placeholder="Course Title"
// //         className="w-full mb-4 p-3 border rounded"
// //         onChange={handleChange}
// //       />

// //       <input
// //         name="thumbnail"
// //         placeholder="Course Image URL"
// //         className="w-full mb-4 p-3 border rounded"
// //         onChange={handleChange}
// //       />

// //       <textarea
// //         name="description"
// //         placeholder="Course Description"
// //         className="w-full mb-4 p-3 border rounded"
// //         onChange={handleChange}
// //       />

// //       <div className="grid grid-cols-2 gap-4 mb-4">
// //         <select
// //           name="category"
// //           className="p-3 border rounded"
// //           onChange={handleChange}
// //         >
// //           <option>Programming</option>
// //           <option>Web Development</option>
// //           <option>AI</option>
// //           <option>Database</option>
// //         </select>

// //         <select
// //           name="difficulty"
// //           className="p-3 border rounded"
// //           onChange={handleChange}
// //         >
// //           <option>Beginner</option>
// //           <option>Intermediate</option>
// //           <option>Advanced</option>
// //         </select>
// //       </div>

// //       <input
// //         name="price"
// //         type="number"
// //         className="w-full mb-6 p-3 border rounded"
// //         value={form.price}
// //         onChange={handleChange}
// //       />

// //       <button
// //         onClick={createCourse}
// //         className="w-full bg-purple-600 text-white py-3 rounded-lg"
// //       >
// //         Create Course
// //       </button>
// //     </div>
// //   );
// // }

// // // import { useState } from "react";
// // // import { useAuth } from "../../context/AuthContext";
// // // import { useNavigate } from "react-router-dom";

// // // export default function CreateCourse() {
// // //   const { user } = useAuth();
// // //   const navigate = useNavigate();

// // //   const [title, setTitle] = useState("");

// // //   const createCourse = () => {
// // //     if (!title) return alert("Enter course title");

// // //     const courses =
// // //       JSON.parse(localStorage.getItem("all_courses")) || [];

// // //     courses.push({
// // //       id: Date.now(),
// // //       title,
// // //       instructor: user.name,
// // //       instructorEmail: user.email,
// // //       published: true,
// // //       category: "General"
// // //     });

// // //     localStorage.setItem("all_courses", JSON.stringify(courses));
// // //     navigate("/instructor/my-courses");
// // //   };

// // //   return (
// // //     <div className="p-8">
// // //       <h1 className="text-2xl font-semibold mb-4">➕ Create Course</h1>

// // //       <input
// // //         className="border px-4 py-2 rounded w-full mb-4"
// // //         placeholder="Course Title"
// // //         value={title}
// // //         onChange={(e) => setTitle(e.target.value)}
// // //       />

// // //       <button
// // //         onClick={createCourse}
// // //         className="bg-purple-600 text-white px-6 py-2 rounded"
// // //       >
// // //         Create Course
// // //       </button>
// // //     </div>
// // //   );
// // // }
