1️⃣ Project Structure

The project has two main folders:

BusSchedulingSystem/
├─ frontend/       # React frontend
├─ backend/        # Node.js + Express backend


frontend/: Contains the React application that interacts with users.

backend/: Contains the server, APIs, database models, and logic.

Both folders have their own .gitignore to exclude node_modules, build/dist files, and .env secrets.

2️⃣ How to Clone

In VSCode or terminal:

git clone https://github.com/yourusername/BusSchedulingSystem.git
cd BusSchedulingSystem


This will clone the repository with both frontend and backend folders intact.

3️⃣ Backend Setup

Navigate to the backend folder:

cd backend


Install dependencies:

npm install


Create a .env file inside the backend folder with variables like:

PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Start the backend server:

npm run dev   # or `node app.js` if not using nodemon


The backend will run at http://localhost:3000.

4️⃣ Frontend Setup

Open a new terminal and navigate to frontend:

cd frontend


Install dependencies:

npm install


Start the frontend server:

npm start


The frontend will run on http://localhost:5173 (or default React port).

5️⃣ Usage

Open the frontend URL in a browser.

Interact with the app:

View buses and schedules

Add or manage bus posts (if admin)

Book tickets and leave reviews

The frontend communicates with the backend via APIs.

6️⃣ Notes

.env files are not included in the repo.

node_modules are not included — run npm install for both frontend and backend.

Make sure your MongoDB connection is correct before running the backend.
