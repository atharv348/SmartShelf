# SmartShelf - Library Management System

SmartShelf is a full-stack application designed for managing library resources, including books, users, and issue records. It features a React-based frontend and a Node.js/Mongoose-based backend.

## Project Structure

- **client/**: React frontend built with Vite.
- **server/**: Node.js backend with Mongoose for MongoDB interaction.
- **Project_Report.md**: Detailed project report.

## Features

- **User Management**: Add, view, and manage library users.
- **Book Management**: Catalog and manage book details.
- **Issue Records**: Track book borrowing and returns.
- **Machine Learning Integration**: Includes scripts for model training and data generation.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (running instance)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd daisy
   ```

2. Install dependencies for both client and server:
   ```bash
   # Install client dependencies
   cd client
   npm install

   # Install server dependencies
   cd ../server
   npm install
   ```

### Running the Application

1. **Start the Server**:
   ```bash
   cd server
   npm start
   ```

2. **Start the Client**:
   ```bash
   cd client
   npm run dev
   ```

## ML Integration

The server includes scripts for:
- Data generation (`generate-10k.mjs`)
- Book import (`import-books.mjs`)
- Model training (`train-model.mjs`)
- Database seeding (`seed.mjs`)

## License

MIT
