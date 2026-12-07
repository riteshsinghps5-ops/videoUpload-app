User Management System

A full-stack application that enables users to:

Create accounts and log in securely.

Upload profile pictures, videos, and bio information.

Manage their data via a responsive and intuitive user interface.

View uploaded content in a listing format.

Features

Create Account
Allows users to register by providing essential details such as email, password, and other profile information.

Upon successful registration, the user can log in to access the platform.

Login
Users can log in securely using their registered email and password.

Upon successful login, a JWT token is generated and stored in the browser's local storage for authentication.

Upload Data Page
Enables users to manage their profile and upload additional data.

Features include:

Uploading and updating a profile picture.

Adding a bio.

Uploading videos with a title and description.

Viewing previously uploaded videos.

Pop-Ups:

Bio Pop-Up:

Add or update bio information via a modal pop-up.

Maximum length: 500 characters.

Video Upload Pop-Up:

Add a video file (.mp4 format only) with a title (max 30 characters) and description (max 120 characters).

Listing Page
Displays all uploaded content in a list format.

Users can navigate to this page to view their uploaded videos and data.

Tech Stack

Frontend:

React.js: Component-based UI development.

CSS Modules: Modular styling for components.

Backend:

Node.js: Server-side scripting.

Express.js: Framework for building REST APIs.

MongoDB: Database for storing user and video data.

Mongoose: ODM for MongoDB.

Middleware:

JWT: For user authentication.

Multer: For handling file uploads.

API Endpoints

Authentication

Create Account: POST /api/users/create-account
Body: { email, password, ... }

Response: Success or failure message.

Login: POST /api/users/login
Body: { email, password }

Response: JWT token on success.

User Management

Get User Data: GET /api/users/user-data
Headers: { Authorization: Bearer }

Response: User's profile data.

Upload Profile Picture: POST /api/users/profile-pic
Headers: { Authorization: Bearer }

Body: multipart/form-data { profilePic }

Response: Updated user profile picture path.

Add Bio: POST /api/users/bio
Headers: { Authorization: Bearer }

Body: { bio }

Response: Updated bio.

Upload Video: POST /api/users/video
Headers: { Authorization: Bearer }

Body: multipart/form-data { title, description, videoFile }

Response: Updated user videos list.

Get All Videos: GET /api/users/:userId/videos
Response: List of all uploaded videos for the user.

Setup Instructions

Prerequisites:
Node.js: Installed on your machine.

MongoDB: Running locally or hosted.

Backend Setup:

Clone the repository and navigate to the backend folder.

Install dependencies:

npm install

Create a .env file and add the following:
PORT=5000 MONGO_URI=<your_mongo_connection_string> JWT_SECRET=<your_secret_key>

Start the backend server:
npm start

Frontend Setup:

Navigate to the frontend folder.

Install dependencies:

npm install

Start the development server:
npm start

How to Use

Create an Account:
Open the app and navigate to the "Create Account" page.

Fill in your details and submit.

Log In:
Use your registered email and password to log in.

Upload Data:
Add or update your profile picture, bio, and videos.

Use the "Upload Video" button to add new video content.

View Content:
Navigate to the "Listing Page" to view your uploaded data.

Project Screenshots

Upload Data Page

Description of how the Upload Data page looks and its functionality.

Video Listing Page

Description of the Listing page.

Future Enhancements

Add user roles (e.g., Admin, User).

Implement video streaming optimization.

Integrate third-party storage (e.g., AWS S3) for uploaded files.