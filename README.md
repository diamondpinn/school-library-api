School Library Management API
A professional RESTful backend system built with Node.js, Express, and MongoDB designed to manage library operations, including book tracking, student registrations, and borrowing/returning transactions.

🚀 Key Features
MVC Architecture: Structured following the Model-View-Controller design pattern for scalability.

Relational Data Mapping: Utilizes Mongoose .populate() to link Books with Authors, Students, and Attendants.

Transaction Logic: Automated status updates (IN/OUT) and record-keeping for borrowed books.

Advanced Querying: Integrated search functionality by title and server-side pagination.

Data Validation: Unique ISBN enforcement and error handling for duplicate entries.

🛠️ Tech Stack
Runtime: Node.js

Framework: Express.js

Database: MongoDB Atlas (Cloud)

ODM: Mongoose

API Testing: Postman

⚙️ Local Setup & Installation
1. Initialize the Environment
Ensure you have Node.js and npm installed. Open your terminal in the project root and run:

PowerShell
npm install
2. Environment Configuration
Create a .env file in the root directory and add your credentials:

Code snippet
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
3. Start the Server
To run the server with automatic restarts (Development Mode):

PowerShell
npm run dev
📖 API Documentation
Author Endpoints
POST /api/authors - Create a new author.

GET /api/authors - Retrieve a list of all authors.

Student & Attendant Endpoints
POST /api/students - Register a student user.

POST /api/attendants - Create a library staff profile.

Book Endpoints
POST /api/books - Add a new book to the catalog.

GET /api/books - Fetch all books (Supports ?title=xxx for search and ?page=x for pagination).

POST /api/books/:id/borrow - Process a borrowing transaction (Updates status to OUT).

POST /api/books/:id/return - Process a return transaction (Updates status to IN).

🧪 Testing Workflow (Postman)
Setup Entities: Create an Author, Student, and Attendant to generate unique IDs.

Add Inventory: Create a Book using the Author's ID in the authors array.

Borrowing: Send a POST request to /api/books/<BOOK_ID>/borrow with the Student ID and Attendant ID in the JSON body.

Verification: Run GET /api/books. The response will automatically include full Student and Attendant details for all "OUT" books.

API is protected by JWT

📁 Project Structure
Plaintext
/school-library-api
├── /config         # Database connection configuration
├── /controllers    # Business logic and request handling
├── /models         # Mongoose schemas and data definitions
├── /routes         # Express route definitions
├── .env            # Environment variables (Local only)
├── .gitignore      # Git exclusion rules
├── server.js       # Main application entry point
└── README.md       # Project documentation
