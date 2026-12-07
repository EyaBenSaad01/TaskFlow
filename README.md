# TaskFlow — Project Management Application

TaskFlow is a full-stack project management application designed to help users organize projects, manage tasks, and track their progress through an interactive Kanban board.

The project started with an Angular frontend and JSON Server prototype and was later upgraded to a **Spring Boot + PostgreSQL backend**, providing a more realistic full-stack architecture.

## 🚀 Features

* 🔐 User authentication and registration
* 📊 Dashboard with project and task statistics
* 📁 Project management

  * Create projects
  * Edit projects
  * Delete projects
  * Track project status
* ✅ Task management

  * Create tasks
  * Edit tasks
  * Delete tasks
  * Assign tasks to projects
  * Set priorities
  * Set due dates
  * Track task status
* 📌 Kanban board

  * Drag-and-drop task management
  * Todo
  * In Progress
  * Done
* 👤 User profile
* 💾 Persistent data storage with PostgreSQL
* 🔗 REST API communication between Angular and Spring Boot
* 🌐 Cross-origin communication between frontend and backend

## 🛠️ Technologies

### Frontend

* Angular
* TypeScript
* Angular Material
* Angular CDK
* RxJS
* Reactive Forms
* SCSS
* Angular Routing

### Backend

* Java
* Spring Boot
* Spring Web
* Spring Data JPA
* Hibernate
* Maven

### Database

* PostgreSQL

### Development Tools

* Git & GitHub
* Docker
* VS Code
* IntelliJ IDEA
* REST APIs

## 🏗️ Architecture

TaskFlow follows a client-server architecture:

```text
┌─────────────────────────────┐
│          Angular            │
│         Frontend            │
│                             │
│  Dashboard                  │
│  Projects                   │
│  Tasks / Kanban             │
│  Profile                    │
└──────────────┬──────────────┘
               │
               │ REST API
               │ HTTP
               ▼
┌─────────────────────────────┐
│        Spring Boot          │
│          Backend            │
│                             │
│  Controllers                │
│  Services / Repositories    │
│  JPA Entities               │
└──────────────┬──────────────┘
               │
               │ JPA / Hibernate
               ▼
┌─────────────────────────────┐
│         PostgreSQL          │
│        taskflow_db          │
└─────────────────────────────┘
```

## 📂 Project Structure

```text
TaskFlow/
│
├── frontend/
│   └── Angular application
│       ├── src/
│       │   ├── app/
│       │   │   ├── components/
│       │   │   ├── services/
│       │   │   └── models/
│       │   └── assets/
│       │
│       └── angular.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/TaskFlow/backend/
│   │       │       ├── controller/
│   │       │       ├── entity/
│   │       │       └── repository/
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   └── pom.xml
│
└── README.md
```

## 🔌 REST API

The Spring Boot backend exposes REST endpoints for managing projects and tasks.

### Projects

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| GET    | `/api/projects`      | Get all projects    |
| GET    | `/api/projects/{id}` | Get a project by ID |
| POST   | `/api/projects`      | Create a project    |
| PUT    | `/api/projects/{id}` | Update a project    |
| DELETE | `/api/projects/{id}` | Delete a project    |

### Tasks

| Method | Endpoint          | Description      |
| ------ | ----------------- | ---------------- |
| GET    | `/api/tasks`      | Get all tasks    |
| GET    | `/api/tasks/{id}` | Get a task by ID |
| POST   | `/api/tasks`      | Create a task    |
| PUT    | `/api/tasks/{id}` | Update a task    |
| DELETE | `/api/tasks/{id}` | Delete a task    |

## 🗄️ Database

TaskFlow uses PostgreSQL as its relational database.

Database:

```text
taskflow_db
```

The backend uses **Spring Data JPA and Hibernate** to map Java entities to PostgreSQL tables.

Main entities include:

* `Project`
* `Task`

Example project fields:

```text
id
name
description
status
userId
```

Example task fields:

```text
id
title
description
status
priority
dueDate
projectId
userId
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/HelloKitty-web2/TaskFlow.git
cd TaskFlow
```

### 2. Configure PostgreSQL

Create the database:

```sql
CREATE DATABASE taskflow_db;
```

Then configure the database connection in:

```text
backend/src/main/resources/application.properties
```

Example:

```properties
spring.application.name=backend

spring.datasource.url=jdbc:postgresql://localhost:5432/taskflow_db
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect

server.port=8080
```

> Replace `YOUR_PASSWORD` with your local PostgreSQL password. Do not commit database credentials to GitHub.

### 3. Start the backend

Navigate to the backend:

```bash
cd backend
```

Run:

```bash
./mvnw spring-boot:run
```

The backend will be available at:

```text
http://localhost:8080
```

### 4. Start the Angular frontend

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start Angular:

```bash
ng serve
```

The frontend will be available at:

```text
http://localhost:4200
```

## 🔄 Development History

TaskFlow was developed incrementally.

### Phase 1 — Angular Prototype

The application was initially developed using:

* Angular
* TypeScript
* JSON Server

This phase focused on building the user interface and implementing CRUD functionality.

### Phase 2 — Task Management

Task management functionality was added, including:

* Task CRUD
* Task status
* Task priority
* Due dates
* Project assignment

### Phase 3 — Kanban Board

Angular CDK Drag & Drop was integrated to create an interactive Kanban board.

Tasks can be moved between:

```text
Todo → In Progress → Done
```

### Phase 4 — Spring Boot Backend

The JSON Server prototype was replaced with a Java backend using:

* Spring Boot
* Spring Data JPA
* Hibernate
* REST APIs

### Phase 5 — PostgreSQL

The application was connected to PostgreSQL for persistent relational data storage.

The final architecture is:

```text
Angular → REST API → Spring Boot → JPA/Hibernate → PostgreSQL
```

## 🧠 What I Learned

Developing TaskFlow helped me gain practical experience with full-stack development, including:

* Building component-based applications with Angular
* Working with TypeScript and reactive forms
* Creating reusable Angular services
* Implementing CRUD operations
* Building REST APIs with Spring Boot
* Working with JPA and Hibernate
* Connecting Java applications to PostgreSQL
* Designing frontend/backend communication
* Handling CORS configuration
* Debugging API and database errors
* Working with relational databases
* Using Git and GitHub for version control
* Migrating from a prototype backend to a production-oriented architecture

## 🔮 Future Improvements

Possible future improvements include:

* JWT-based authentication
* Role-based authorization
* User-to-user task assignment
* Project members
* Task comments
* File attachments
* Notifications
* Search and filtering
* Pagination
* Dockerized frontend, backend, and PostgreSQL
* Automated testing
* CI/CD pipeline
* Deployment to a cloud platform

## 👩‍💻 Author

**Aya Ben Saad**

Computer Science / Software Development Student

GitHub:
https://github.com/HelloKitty-web2

---

⭐ If you find this project interesting, feel free to explore the repository and follow its development.
