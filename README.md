# Todo Task Manager

A full-stack task management application built with **Spring Boot** (backend) and **React** (frontend) with **MySQL** database.

## 📋 Features

- ✅ Create new tasks with title and description
- ✅ View the 5 most recent incomplete tasks
- ✅ Mark tasks as complete (auto-removes from list)
- ✅ Clean and professional UI with gradient design
- ✅ Real-time task updates
- ✅ RESTful API backend
- ✅ Responsive design

## 🛠️ Tech Stack

### Backend
- **Java 17**
- **Spring Boot 4.0.0**
- **Spring Data JPA**
- **Spring Security**
- **MySQL 8.0**
- **Maven**

### Frontend
- **React 19**
- **TypeScript**
- **Vite**
- **Axios** (for API calls)

### DevOps
- **Docker**
- **Docker Compose**

## 📦 Project Structure

```
demo/
├── todo-backend/           # Spring Boot API server
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/todo/
│   │   │   │   ├── DemoApplication.java
│   │   │   │   ├── controller/TaskController.java
│   │   │   │   ├── model/Task.java
│   │   │   │   └── repository/TaskRepository.java
│   │   │   └── resources/application.properties
│   │   └── test/
│   ├── pom.xml
│   └── dockerFile
│
├── todo-frontend/          # React UI application
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.tsx
│   │   │   └── TaskList.tsx
│   │   ├── services/taskService.ts
│   │   ├── types/Task.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── dockerFile
│
└── docker-compose.yml      # Docker orchestration
```

## 🚀 Quick Start

### Option 1: Using Docker (Recommended)

#### Prerequisites
- Docker Desktop installed and running
- Docker Hub account (for authentication)

#### Steps
1. Log in to Docker Hub:
   ```powershell
   docker login
   ```

2. Run the application:
   ```powershell
   cd "demo (1)"
   docker compose up --build
   ```

3. Access the application:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8080

4. Stop the application:
   ```powershell
   docker compose down
   ```

### Option 2: Local Development

#### Prerequisites
- Java 17 or higher
- Node.js 18+
- MySQL 8.0
- Maven

#### Backend Setup
1. Navigate to backend directory:
   ```powershell
   cd todo-backend
   ```

2. Set Java environment variable (if needed):
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
   ```

3. Run the backend:
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```
   - Backend runs on: http://localhost:8080

#### Frontend Setup
1. In a new terminal, navigate to frontend directory:
   ```powershell
   cd todo-frontend
   ```

2. Install dependencies:
   ```powershell
   npm install
   ```

3. Start the development server:
   ```powershell
   npm run dev
   ```
   - Frontend runs on: http://localhost:5173

## 📝 API Endpoints

### Get All Tasks
```
GET /api/tasks
Response: Task[]
```

### Create Task
```
POST /api/tasks
Body: { "title": "string", "description": "string" }
Response: Task
```

### Mark Task Complete
```
PUT /api/tasks/{id}/complete
Response: 200 OK
```

## 🗄️ Database

### MySQL Configuration
- **Host**: localhost:3306 (or mysql:3306 in Docker)
- **Database**: tododb
- **Username**: root (local) / todouser (Docker)
- **Password**: 1234 (local) / todopass (Docker)

### Task Table Schema
```sql
CREATE TABLE task (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 UI Features

- **Gradient Background**: Purple gradient (linear-gradient(135deg, #667eea 0%, #764ba2 100%))
- **Clean Cards**: White cards with subtle shadows
- **Hover Effects**: Smooth animations on buttons and task cards
- **Task Counter**: Shows "Active Tasks (X/5)"
- **Empty State**: Friendly message when no tasks exist
- **Responsive Design**: Works on desktop and tablet

## 🔧 Configuration

### Environment Variables (Docker)
```yaml
SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/tododb
SPRING_DATASOURCE_USERNAME: todouser
SPRING_DATASOURCE_PASSWORD: todopass
SPRING_JPA_HIBERNATE_DDL_AUTO: update
```

### Frontend API URL
- Local: http://localhost:8080/api/tasks
- Docker: http://backend:8080/api/tasks (automatic)

## 📱 Usage Guide

1. **Create a Task**:
   - Enter task title (required)
   - Enter task description (optional)
   - Click "+ Add Task"

2. **View Tasks**:
   - See up to 5 most recent incomplete tasks
   - Tasks are displayed in card format

3. **Complete a Task**:
   - Click "✓ Mark Complete" button on any task
   - Task automatically disappears from the list

## 🐛 Troubleshooting

### Issue: Port already in use
**Solution**: Change the port in docker-compose.yml
```yaml
ports:
  - "3307:3306"  # Changed from 3306
```

### Issue: JAVA_HOME not set
**Solution**: Set Java path:
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
```

### Issue: Docker authentication error
**Solution**: Log out and back in:
```powershell
docker logout
docker login
```

### Issue: MySQL connection refused
**Solution**: Ensure MySQL is running or start Docker containers:
```powershell
docker compose up -d
```

## 📄 Build & Deployment

### Build Frontend
```powershell
npm run build
```

### Build Backend
```powershell
mvn clean package
```

### Build Docker Images
```powershell
docker compose build
```

## 🔐 Security Notes

- Default Spring Security password is generated (check console logs)
- Never commit sensitive data to version control
- Update security configuration before production deployment

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Docker Documentation](https://docs.docker.com)

## 👨‍💻 Development

### Run tests
```powershell
# Backend
mvn test

# Frontend
npm run lint
```

### Code formatting
```powershell
# Frontend
npm run lint
```

## 📝 License

This project is open source and available under the MIT License.

## 📧 Support

For issues and questions, please create an issue in the repository.

---

**Happy Task Managing! 🎯**
