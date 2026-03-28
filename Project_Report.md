# Project Report: Smart Library Management System

## 1. Title of the Project, Abstract, Introduction
**Project Title:** Smart Library Management System (BiblioTech)

**Abstract:**
The Smart Library Management System is a modern, full-stack web application designed to streamline library operations such as book inventory management, member registration, and the tracking of book issues and returns. Built using the MERN stack (MongoDB, Express.js, React, Node.js), the system provides a responsive and intuitive interface for librarians and students to interact with library resources efficiently. Key features include automated fine calculation, real-time availability tracking, and comprehensive search functionality.

**Introduction:**
Traditional library management often involves tedious manual record-keeping, which is prone to errors and inefficiencies. This project aims to digitize these processes, providing a centralized platform for managing all library-related tasks. By leveraging modern web technologies, the system ensures data integrity, enhances accessibility, and significantly reduces the administrative burden on library staff.

## 2. Software Requirement Specification (SRS)
**Functional Requirements:**
- **User Management:** Add, update, and view library members (students, librarians, admins).
- **Book Management:** Maintain a catalog of books with details like title, author, ISBN, and category.
- **Issue/Return System:** Process book issuance to members and track returns.
- **Fine Calculation:** Automatically calculate fines for overdue books.
- **Search & Filtering:** Search for books and users; filter transaction records by status.
- **Real-time Updates:** Update book availability status immediately upon issue or return.

**Non-Functional Requirements:**
- **Usability:** A clean and responsive UI built with React Bootstrap.
- **Reliability:** Secure data storage in MongoDB with Mongoose validation.
- **Performance:** Fast response times using an optimized Express backend and Vite-powered frontend.
- **Scalability:** The MERN architecture allows for easy scaling of both frontend and backend components.

## 3. Conceptual Design
**ER Features:**
- **Entities:** User, Book, IssueRecord.
- **Relationships:**
    - A **User** can have multiple **IssueRecords**.
    - A **Book** can be associated with multiple **IssueRecords** (over time).
    - Each **IssueRecord** links one **User** to one **Book**.

**Relational Model & Normalization:**
The database is designed to follow normalization principles (1NF, 2NF, 3NF):
- **Users Table:** `_id`, `name`, `email` (Unique), `role`, `memberId` (Unique).
- **Books Table:** `_id`, `title`, `author`, `isbn` (Unique), `category`, `status`.
- **IssueRecords Table:** `_id`, `bookId` (FK), `userId` (FK), `issueDate`, `dueDate`, `returnDate`, `fine`.

## 4. Graphical User Interface & Source Code
**GUI Overview:**
- **Home Page:** Dashboard with quick access to major modules.
- **Books Page:** Table view of all books with search and an "Add Book" modal.
- **Users Page:** Table view of all members with search and an "Add User" modal.
- **Issue/Return Page:** Interface for processing transactions and viewing history with status filters.

**Source Code Highlights:**
- **Frontend:** React components with state management using `useState` and `useEffect`.
- **Backend:** Node.js/Express server with Mongoose models and modular API routes.
- **API Integration:** Axios-based service layer for clean communication between frontend and backend.

## 5. Testing Document
**Manual Testing:**
- Verified that adding a book with an existing ISBN returns a validation error.
- Confirmed that issuing a book correctly changes its status from "available" to "issued".
- Tested fine calculation by setting a backdated due date on return.

**Automation Testing (Conceptual):**
- Unit tests for Mongoose models to ensure schema constraints are respected.
- API testing using tools like Postman to verify route responses and status codes.

## 6. Conclusion
The Smart Library Management System successfully demonstrates the application of modern software engineering principles and database concepts. By using the MERN stack, the project provides a scalable and maintainable solution for modernizing library operations. The implementation follows the full SDLC, from requirement gathering and design to coding and testing, resulting in a functional and user-friendly application.
