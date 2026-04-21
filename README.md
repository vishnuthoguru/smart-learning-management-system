# LMS-CMS (Learning Management System - Course Management System)

A comprehensive, full-stack Learning Management System and Course Management System built with modern web technologies. This platform enables instructors to create and manage courses, and allows students to enroll, learn, and earn certificates.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Database Models](#database-models)
- [API Routes](#api-routes)
- [Frontend Pages & Components](#frontend-pages--components)
- [Key Features Breakdown](#key-features-breakdown)
- [User Roles](#user-roles)

---

## 📌 Project Overview

The LMS-CMS is a multi-role educational platform that streamlines the process of:
- **Course Creation & Management**: Instructors can create and manage courses
- **Course Enrollment**: Students can browse and enroll in courses
- **Payment Processing**: Secure payment integration for course purchases
- **Certificate Generation**: Automatic certificate generation upon course completion
- **Analytics & Tracking**: Both instructors and students can track progress and performance
- **Support System**: Built-in chatbot and help desk for student support

---

## ✨ Features

### Student Features
- 📚 **Browse Course Catalog**: Discover courses by category, difficulty level, and instructor
- 🎓 **Course Enrollment**: Enroll in courses with integrated payment processing
- 📖 **Course Player**: Interactive course content with video player and quizzes
- 📊 **Analytics Dashboard**: Track learning progress and performance metrics
- 📜 **Certificate Management**: View and download earned certificates with QR codes
- 💳 **Payment History**: Track all course payments and transactions
- 👤 **Profile Management**: Update personal information and preferences
- 💬 **Help Support**: Integrated chatbot and help desk for assistance

### Instructor Features
- ✏️ **Create Courses**: Intuitive course creation with multimedia support
- 📊 **Course Analytics**: View detailed analytics about course performance
- 👥 **Student Management**: Monitor enrolled students and their progress
- 📈 **Performance Tracking**: Track course completion rates and student engagement

### Admin Features
- 🛡️ **Dashboard Overview**: System-wide analytics and statistics
- 👨‍💼 **User Management**: Manage users across all roles
- 📊 **System Monitoring**: Monitor platform activity and performance

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js (ESM modules)
- **Framework**: Express.js 5.2.1
- **Database**: MongoDB with Mongoose 9.2.2
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **CORS**: Cross-Origin Resource Sharing enabled
- **Environment**: dotenv for configuration management
- **Development**: Nodemon for hot reload

### Frontend
- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS 4.1.17
- **HTTP Client**: Axios 1.3.2
- **Routing**: React Router DOM 7.13.1
- **Charts**: Chart.js with react-chartjs-2
- **Document Generation**: 
  - jsPDF for PDF creation
  - html2canvas for screenshot capture
  - jspdf-autotable for formatted tables
- **QR Code**: qrcode library for certificate QR codes
- **Notifications**: react-toastify for user feedback
- **Linting**: ESLint with React support

---

## 📁 Project Structure

```
LMS-CMS/
├── backend/
│   ├── config/
│   │   └── db.js                    # MongoDB connection configuration
│   ├── controllers/
│   │   ├── authController.js         # Authentication logic (login, register)
│   │   ├── courseController.js       # Course CRUD operations
│   │   └── enrollController.js       # Enrollment management
│   ├── models/
│   │   ├── User.js                   # User schema (student, instructor, admin)
│   │   ├── Course.js                 # Course schema
│   │   ├── Enrollment.js            # Enrollment tracking
│   │   └── Payment.js               # Payment records
│   ├── routes/
│   │   ├── authRoutes.js            # Auth endpoints
│   │   ├── courseRoutes.js          # Course endpoints
│   │   └── enrollRoutes.js          # Enrollment endpoints
│   ├── seedCourses.js               # Database seeding script
│   ├── server.js                    # Express app initialization
│   └── package.json
│
├── frontend/
│   ├── public/                       # Static assets
│   ├── src/
│   │   ├── assets/                   # Images, icons, and media
│   │   ├── components/
│   │   │   ├── Navbar.jsx            # Navigation component
│   │   │   ├── ProtectedRoute.jsx    # Route protection wrapper
│   │   │   └── QuizComponent.jsx     # Quiz functionality
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # Authentication context (global state)
│   │   ├── data/
│   │   │   └── courseContent.js      # Course content data structure
│   │   ├── layouts/
│   │   │   ├── StudentLayout.jsx     # Student dashboard layout
│   │   │   └── InstructorLayout.jsx  # Instructor dashboard layout
│   │   ├── pages/
│   │   │   ├── Login.jsx             # Login page
│   │   │   ├── Register.jsx          # Registration page
│   │   │   ├── LandingPage.jsx       # Home page
│   │   │   ├── StudentDashboard.jsx  # Student main dashboard
│   │   │   ├── InstructorDashboard.jsx # Instructor main dashboard
│   │   │   ├── AdminDashboard.jsx    # Admin main dashboard
│   │   │   ├── student/
│   │   │   │   ├── CourseCatalog.jsx         # Browse available courses
│   │   │   │   ├── CourseDetail.jsx         # Course information page
│   │   │   │   ├── CoursePlayer.jsx         # Interactive course player
│   │   │   │   ├── MyCourses.jsx            # Enrolled courses list
│   │   │   │   ├── EnrollCourse.jsx         # Course enrollment page
│   │   │   │   ├── MyCertificates.jsx       # Certificate listing
│   │   │   │   ├── ViewCertificate.jsx      # Certificate viewer
│   │   │   │   ├── CertificatePage.jsx      # Certificate generation
│   │   │   │   ├── StudentAnalytics.jsx     # Progress analytics
│   │   │   │   ├── PaymentHistory.jsx       # Transaction history
│   │   │   │   ├── MyProfile.jsx            # User profile management
│   │   │   │   ├── ChatbotHelp.jsx          # AI chatbot support
│   │   │   │   └── HelpDesk.jsx             # Help desk support
│   │   │   └── instructor/
│   │   │       ├── CreateCourse.jsx         # Course creation form
│   │   │       ├── MyCourses.jsx            # Instructor's courses
│   │   │       ├── CourseAnalytics.jsx      # Course performance metrics
│   │   │       └── CourseStudents.jsx       # Enrolled students management
│   │   ├── utils/
│   │   │   ├── certificateUtils.js   # Certificate utility functions
│   │   │   └── generateCertificate.js # PDF certificate generation
│   │   ├── App.jsx                   # Main React app component
│   │   ├── main.jsx                  # React DOM entry point
│   │   └── index.css                 # Global styles
│   ├── vite.config.js                # Vite build configuration
│   ├── eslint.config.js              # ESLint configuration
│   ├── package.json                  # Frontend dependencies
│   └── README.md                     # Frontend-specific documentation
│
└── README.md                         # This file
```

---

## 📋 Prerequisites

Before getting started, ensure you have the following installed:

- **Node.js**: v16 or higher ([Download](https://nodejs.org/))
- **npm**: v7 or higher (comes with Node.js)
- **MongoDB**: v4.4 or higher ([Download](https://www.mongodb.com/try/download/community))
- **Git**: For version control ([Download](https://git-scm.com/))

### Verify Installation

```bash
node --version
npm --version
mongod --version
```

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd LMS-CMS
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (see Environment Variables section)
# Add your MongoDB URI and JWT secret
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

### Step 4: Database Setup (Optional - Seed Initial Data)

```bash
# From backend directory
node seedCourses.js
```

---

## 🔐 Environment Variables

### Backend (.env file)

Create a `.env` file in the `backend` directory with the following variables:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/lms-cms

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_choose_a_strong_one

# Server Port (Optional)
PORT=5000

# Node Environment
NODE_ENV=development
```

### Frontend (.env file - Optional)

Create a `.env` file in the `frontend` directory for API configuration:

```env
# API Base URL
VITE_API_URL=http://localhost:5000/api

# App Environment
VITE_ENV=development
```

---

## ▶️ Running the Application

### Option 1: Running Backend and Frontend Separately

**Terminal 1 - Start MongoDB**
```bash
mongod
```

**Terminal 2 - Start Backend Server**
```bash
cd backend
npm install
npm start
# or with Nodemon for development (auto-reload)
npx nodemon server.js
```

The backend will run on `http://localhost:5000`

**Terminal 3 - Start Frontend Development Server**
```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is in use)

### Option 2: Building for Production

**Frontend Build**
```bash
cd frontend
npm run build
```

This creates an optimized production build in the `dist/` folder.

**Linting**
```bash
cd frontend
npm run lint
```

---

## 📊 Database Models

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: "student", "instructor", "admin"),
  createdAt: Date,
  updatedAt: Date
}
```

### Course Model
```javascript
{
  title: String,
  category: String,
  difficulty: String (beginner, intermediate, advanced),
  instructor: String,
  instructorEmail: String,
  thumbnail: String (image URL),
  description: String,
  price: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Enrollment Model
```javascript
{
  studentId: ObjectId (references User),
  courseId: ObjectId (references Course),
  enrollmentDate: Date,
  completionStatus: String,
  progress: Number (0-100),
  createdAt: Date,
  updatedAt: Date
}
```

### Payment Model
```javascript
{
  studentId: ObjectId (references User),
  courseId: ObjectId (references Course),
  amount: Number,
  status: String (pending, completed, failed),
  transactionId: String,
  paymentDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 API Routes

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate user and get JWT token |
| POST | `/logout` | Logout user |
| GET | `/profile` | Get current user profile |
| PUT | `/profile` | Update user profile |
| POST | `/refresh` | Refresh JWT token |

### Course Routes (`/api/courses`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all courses with filtering |
| GET | `/:id` | Get specific course details |
| POST | `/` | Create new course (Instructor/Admin) |
| PUT | `/:id` | Update course (Instructor/Admin) |
| DELETE | `/:id` | Delete course (Instructor/Admin) |
| GET | `/instructor/:id` | Get courses by instructor |
| GET | `/category/:category` | Get courses by category |

### Enrollment Routes (`/api/enroll`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/` | Enroll student in course |
| GET | `/student/:id` | Get student's enrolled courses |
| GET | `/course/:id` | Get students enrolled in course |
| PUT | `/:id/progress` | Update course progress |
| POST | `/:id/complete` | Mark course as completed |

### Payment Routes (if separate)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/create-payment` | Initiate payment |
| GET | `/history/:studentId` | Get payment history |
| POST | `/verify` | Verify payment |

---

## 🖥️ Frontend Pages & Components

### Public Pages
- **LandingPage**: Home page with course featured
- **Login**: User authentication
- **Register**: New user account creation

### Student Pages
- **StudentDashboard**: Main student hub
- **CourseCatalog**: Browse all available courses
- **CourseDetail**: Course information and preview
- **CoursePlayer**: Interactive course learning interface
- **MyCourses**: List of enrolled courses
- **MyCertificates**: View earned certificates
- **StudentAnalytics**: Learning progress and statistics
- **PaymentHistory**: Transaction records
- **MyProfile**: User profile management
- **ChatbotHelp**: AI-powered support assistant
- **HelpDesk**: Contact support system

### Instructor Pages
- **InstructorDashboard**: Main instructor hub
- **CreateCourse**: New course creation form
- **MyCourses**: List of created courses
- **CourseAnalytics**: Course performance metrics
- **CourseStudents**: Enrolled students management

### Admin Pages
- **AdminDashboard**: System overview and statistics

### Key Components
- **Navbar**: Navigation component with role-based menu
- **ProtectedRoute**: Route guard for authenticated users
- **QuizComponent**: Interactive quiz implementation

---

## 🎯 Key Features Breakdown

### 1. Authentication & Authorization
- User registration with role selection
- Secure login with JWT tokens
- Role-based access control (RBAC)
- Password hashing with bcryptjs
- Protected routes and API endpoints

### 2. Course Management
- Create courses with multimedia content
- Categorize courses by difficulty and subject
- Course searching and filtering
- Instructor dashboard for course management
- Student progress tracking

### 3. Enrollment System
- Browse and enroll in courses
- Track enrollment history
- Monitor student progress
- Course completion status

### 4. Payment System
- Integrated payment processing
- Payment history tracking
- Transaction verification
- Receipt management

### 5. Certificate Generation
- Automatic certificate upon completion
- PDF download capability
- QR code integration for verification
- Certificate viewing and management

### 6. Analytics & Reporting
- Student performance metrics
- Course analytics for instructors
- Progress tracking and visualization
- Chart.js integration for data visualization

### 7. Support System
- AI-powered chatbot (ChatbotHelp)
- Help desk for support tickets
- Real-time notifications with react-toastify

---

## 👥 User Roles

### Student
- Browse and enroll in available courses
- Access course materials and quizzes
- Track learning progress
- Earn and manage certificates
- Make payments
- Access analytics and performance metrics
- Use chatbot and help desk support

### Instructor
- Create and manage courses
- View student enrollments
- Track course analytics
- Monitor student performance
- Update course materials

### Admin
- Manage all system users
- Monitor overall platform activity
- Access system-wide analytics
- Manage courses and enrollments
- Handle system administration tasks

---

## 📝 Development Guidelines

### Code Structure
- **Backend**: MVC architecture with controllers, models, and routes
- **Frontend**: Component-based architecture with context for state management
- **Database**: MongoDB with Mongoose ODM

### Best Practices
- Use environment variables for sensitive information
- Implement error handling on both frontend and backend
- Use JWT for API authentication
- Validate user input on both sides
- Follow RESTful API conventions
- Use Tailwind CSS for responsive design

### Contributing
1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Commit your changes: `git commit -am 'Add your feature'`
3. Push to the branch: `git push origin feature/your-feature-name`
4. Create a Pull Request

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check MONGO_URI format in .env file
- Verify network connectivity to MongoDB server

### Port Already in Use
- Backend: Change PORT in .env file
- Frontend: Vite will auto-assign next available port

### Module Not Found Errors
- Clear `node_modules`: `rm -rf node_modules` (or `rmdir /s node_modules` on Windows)
- Reinstall: `npm install`
- Clear npm cache: `npm cache clean --force`

### Styling Issues
- Rebuild Tailwind CSS: `npm run build`
- Clear browser cache (Ctrl+Shift+Delete)

### Authentication Issues
- Clear localStorage: `localStorage.clear()` in browser console
- Verify JWT_SECRET is set correctly
- Check token expiration

---

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Axios Documentation](https://axios-http.com/)

---

## 📄 License

This project is licensed under the ISC License - see the package.json file for details.

---

## 👨‍💻 Support & Contact

For issues, bugs, or feature requests, please create an issue in the repository or contact the development team.

---

## 🎉 Thank You!

Thank you for using LMS-CMS. We hope this platform helps educators create impactful learning experiences and students achieve their educational goals.

**Happy Learning! 🚀**
