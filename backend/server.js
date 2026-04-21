import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

app.get("/", (req, res) => {
  res.send("API running...");
});

app.listen(5000, () => console.log("Server running on port 5000"));
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";

// import courseRouties from "./routes/courseRoutes.js";   

// import enrollRoutes from "./routes/enrollRoutes.js";


// dotenv.config();
// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", authRoutes);


// app.use("/api/courses", courseRouties);

// app.use("/api/enroll", enrollRoutes); 

// app.get("/", (req, res) => {
//   res.send("API running...");
// });



// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>
//   console.log(`✅ Server running on port ${PORT}`)
// );

// // const express = require("express");
// // const cors = require("cors");
// // const dotenv = require("dotenv");
// // const connectDB = require("./config/db");

// // dotenv.config();
// // connectDB();

// // const app = express();

// // app.use(cors());
// // app.use(express.json());

// // app.use("/api/auth", require("./routes/authRoutes"));

// // app.get("/", (req, res) => {
// //   res.send("🚀 LMS Backend Running");
// // });

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () =>
// //   console.log(`✅ Server running on port ${PORT}`)
// // );
