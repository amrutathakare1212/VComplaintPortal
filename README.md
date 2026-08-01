Village Complaint Portal:----
A simple frontend prototype for village citizens to register complaints, track status, and for admins to manage and update complaints. Built with plain HTML, CSS, and JavaScript (uses browser local Storage for persistence).

Features:---
User registration and login (client-side)
Register a complaint with category and description
Track complaint status by ID
Admin dashboard to view complaints and change status (Pending / In Progress / Solved)
Static pages: Home, About, Notices, Documents
Image-based hero with responsive design

Quick start (run locally):----
Open a terminal in the project folder:--
cd "C:\Users\NEW USER\Desktop\VComplaintPortal"
Start a simple local server (Python):--
python -m http.server 8000
Open in your browser:--
http://127.0.0.1:8000

Usage notes:----
This is a frontend-only prototype. All data (users, complaints, session) is stored in the browser localStorage (key names used: villageUsers, villageComplaints, currentUser).
Demo login (if present): citizen / password (check your local auth.js for seeded users).
To test admin flows, open admin.html and adjust statuses — changes persist in localStorage.
