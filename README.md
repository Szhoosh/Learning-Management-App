# 📚 Learning Management System (LMS)

A comprehensive Learning Management System built with modern web technologies, featuring role-based access control for students and instructors.

## 🚀 Features

### 👨‍🎓 For Students
- **Course Enrollment**: Browse and enroll in available courses
- **Progress Tracking**: Track learning progress and completed lessons
- **PDF Viewer**: View course materials and lesson PDFs
- **Dashboard**: Personalized dashboard with enrolled courses
- **Profile Management**: Update personal information

### 👨‍🏫 For Instructors
- **Course Creation**: Create and manage courses with detailed descriptions
- **Lesson Management**: Add lessons with videos, descriptions, and PDF uploads
- **Course Editing**: Modify course content and details
- **Student Overview**: View enrolled students (via backend)
- **Content Upload**: Upload PDF materials for lessons

### 🔐 Security & Authentication
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access**: Separate permissions for students and instructors
- **Password Hashing**: Secure password storage with bcrypt
- **Session Management**: Persistent login sessions

## 🛠️ Tech Stack

### Backend
- **Framework**: [NestJS](https://nestjs.com/) - Node.js framework
- **Database**: [PostgreSQL](https://www.postgresql.org/) - Relational database
- **ORM**: [TypeORM](https://typeorm.io/) - TypeScript ORM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer for handling file uploads
- **Validation**: Class-validator for request validation

### Frontend
- **Framework**: [React 18](https://reactjs.org/) with TypeScript
- **Routing**: [React Router](https://reactrouter.com/) v6
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for responsive design
- **HTTP Client**: Axios for API communication
- **Icons**: [Lucide React](https://lucide.dev/) for consistent iconography
- **Build Tool**: [Vite](https://vitejs.dev/) for fast development

### Development Tools
- **Language**: TypeScript for type safety
- **Linting**: ESLint for code quality
- **Testing**: Jest (configured but not extensively used)
- **Package Manager**: npm

## 📁 Project Structure

```
LearningManagementSystem/
├── backend/                          # NestJS Backend
│   ├── src/
│   │   ├── app.module.ts            # Main application module
│   │   ├── main.ts                  # Application entry point
│   │   ├── modules/                 # Feature modules
│   │   │   ├── auth/                # Authentication module
│   │   │   │   ├── auth.service.ts     # Login/signup logic
│   │   │   │   ├── jwt.strategy.ts     # JWT validation
│   │   │   │   ├── jwt-auth.guard.ts   # JWT authentication guard
│   │   │   │   ├── role.guard.ts       # Role-based authorization
│   │   │   │   └── role.decorators.ts  # @Roles decorator
│   │   │   ├── users/               # User management
│   │   │   ├── course/              # Course management
│   │   │   └── lesson/              # Lesson management
│   │   └── config/                  # Configuration files
│   ├── uploads/                     # File upload directory
│   │   ├── pdfs/                    # Uploaded PDF files
│   └── package.json
│
├── frontend/                         # React Frontend
│   ├── src/
│   │   ├── components/               # Reusable components
│   │   │   ├── Layout.tsx           # Main layout with navigation
│   │   │   └── CourseCard.tsx       # Course display component
│   │   ├── context/                 # React Context providers
│   │   │   └── AuthContext.tsx      # Authentication state
│   │   ├── pages/                   # Page components
│   │   │   ├── auth/                # Login/Signup pages
│   │   │   ├── Instructor/          # Instructor-specific pages
│   │   │   ├── Student/             # Student-specific pages
│   │   │   └── Profile.tsx          # User profile page
│   │   ├── routes/                  # Route protection
│   │   │   └── RoleRoute.tsx        # Role-based route guard
│   │   ├── types/                   # TypeScript type definitions
│   │   └── api/                     # API client configuration
│   ├── public/                      # Static assets
│   └── package.json
│
└── README.md                         # This file
```

## 🏃‍♂️ Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **PostgreSQL** database
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/learning-management-system.git
   cd learning-management-system
   ```

2. **Set up the Backend**
   ```bash
   cd backend
   npm install

   # Create environment file
   cp .env.example .env
   # Edit .env with your database credentials and JWT secret
   ```

3. **Set up the Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Database Setup**
   ```sql
   -- Create PostgreSQL database
   CREATE DATABASE lms_db;

   -- The application will automatically create tables using TypeORM migrations
   ```

### Configuration

#### Backend (.env)
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_DATABASE=lms_db

# JWT
JWT_SECRET=your_super_secret_jwt_key_here

# Server
PORT=3000
```

#### Frontend
The frontend runs on `http://localhost:5173` and expects the backend at `http://localhost:3000`.

### Running the Application

1. **Start the Backend**
   ```bash
   cd backend
   npm run start:dev
   ```
   Backend will be available at `http://localhost:3000`

2. **Start the Frontend**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will be available at `http://localhost:5173`

3. **Access the Application**
   - Open `http://localhost:5173` in your browser
   - Create an account or login with existing credentials

## 📖 Usage

### User Roles

1. **Sign Up**: Choose between Student or Instructor role
2. **Login**: Use your credentials to access the system

### For Students
1. **Browse Courses**: View all available courses on the courses page
2. **Enroll**: Click "Enroll Now" to join a course
3. **View Content**: Access enrolled courses from your dashboard
4. **Study Materials**: View lessons and download PDF materials

### For Instructors
1. **Create Course**: Use "Create Course" to add new courses
2. **Add Lessons**: Manage course content with videos and PDFs
3. **Upload Materials**: Add PDF files to lessons for student access
4. **Edit Content**: Modify course details and lesson information

## 🔗 API Endpoints

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/login` - User login

### Users
- `GET /user/profile/:id` - Get user profile

### Courses
- `GET /course` - Get all courses
- `GET /course/:id` - Get course by ID
- `POST /course` - Create new course (instructor only)
- `PATCH /course/:id` - Update course (instructor only)
- `DELETE /course/:id` - Delete course (instructor only)
- `GET /course/instructor/:id` - Get courses by instructor
- `GET /course/student/:id` - Get enrolled courses for student
- `POST /course/:id/enroll` - Enroll in course (student only)

### Lessons
- `GET /lesson/course/:courseId` - Get lessons for a course
- `POST /lesson` - Create new lesson (instructor only)
- `PATCH /lesson/:id` - Update lesson (instructor only)
- `DELETE /lesson/:id` - Delete lesson (instructor only)
- `POST /lesson/:id/upload-pdf` - Upload PDF to lesson (instructor only)

## 🔒 Security Features

- **JWT Authentication**: Stateless authentication with expiration
- **Password Hashing**: bcrypt with salt rounds for secure storage
- **Role-Based Authorization**: Guards prevent unauthorized access
- **Input Validation**: Request validation using class-validator
- **CORS Configuration**: Cross-origin resource sharing setup
- **File Upload Security**: Type validation and size limits for uploads

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test

# Frontend tests (if configured)
cd frontend
npm run test
```

## 🚀 Deployment

### Backend Deployment
```bash
cd backend
npm run build
npm run start:prod
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy the dist/ folder to your hosting service
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Use TypeScript for type safety
- Follow ESLint configuration
- Use meaningful commit messages
- Write clear component and function names

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

If you have any questions or issues:
- Create an issue in the GitHub repository
- Check the documentation in the code comments
- Review the API endpoints for integration help

## 🗺️ Roadmap

- [ ] Add course categories and tags
- [ ] Implement progress tracking with percentages
- [ ] Add quiz/assessment functionality
- [ ] Include video streaming capabilities
- [ ] Add discussion forums for courses
- [ ] Implement email notifications
- [ ] Add admin role for system management
- [ ] Include analytics dashboard for instructors

---

**Made with ❤️ using NestJS, React, and PostgreSQL**
