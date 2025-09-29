# Web-based Chat Application with Incognito and Reset Features

## 📌 Overview
This project is a simple **chat application** built using **HTML, CSS, and JavaScript** with backend API endpoints for message persistence.  
It allows users to send messages, view chat history, toggle **incognito mode** (anonymous messages), and reset the entire chat.  
The app demonstrates **UI design, DOM manipulation, API integration, and state management** in JavaScript.

---

## 🚀 Features
- **Send & Receive Messages** – Messages are stored in the backend and displayed in the UI.
- **Incognito Mode** – Send messages anonymously with a hidden identity.
- **Message History** – Fetch all past messages from the server when the page loads.
- **Avatars** – Display profile images for both normal and anonymous users.
- **Reset Chat** – Clear chat history both in UI and database.
- **Keyboard Support** – Press `Enter` to send messages.
- **Auto Scroll** – Chat window scrolls down automatically with new messages.

---

## 🛠️ Technologies Used
- **Frontend:** HTML, CSS, JavaScript (Vanilla JS)
- **Backend:** Node.js with Express (API endpoints)
- **Database:** PostgreSQL / MySQL (depending on setup)
- **Other:** Fetch API for client-server communication

---

## 📂 Project Structure

ALIGNBOX-CHAT/

   ├── public/                    # Static assets served to the client
   
   │   ├── images/                # Image assets
   
   │   │   ├── anonymous.jpg
   
   │   │   ├── group_profile.jpg
   
   │   │   └── img1.jpg
   
   │   ├── app.js                 # Frontend JavaScript (optional if used)
   
   │   ├── index.html             # Main HTML file
   
   │   └── styles.css             # CSS styling
   
├── .env                       # Environment variables (e.g., DB credentials)

├── .gitignore                 # Files/folders to exclude from Git

├── db.js                      # Database connection logic

├── db.sql                     # SQL schema or seed data

├── package.json               # Project metadata and dependencies

├── package-lock.json          # Exact dependency versions

├── server.js                  # Backend server logic (Node.js)


## ⚡ API Endpoints
- `GET /api/messages` → Fetch all messages  
- `POST /api/message` → Save a new user message  


---

## ▶️ How to Run
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd chat-app
Install dependencies:

bash
Copy code
npm install
Start the backend server:

bash
Copy code
node server.js
Open index.html in a browser to use the app.

📸 Screenshots

![WhatsApp Image 2025-09-29 at 5 53 47 PM](https://github.com/user-attachments/assets/3616560b-b1be-4cfe-a0f7-beae7b4b27e0)


 ![3e258d06-1cf5-48fe-b9d5-e00c2db8b2af](https://github.com/user-attachments/assets/3b500541-c8e0-43fe-a2de-ec3ff96e9c98)


✨ Future Improvements

Add real-time chat using WebSockets (Socket.io).

Support multiple users in the same chatroom.

Improve UI with dark/light themes.

Store avatars and usernames per user.

