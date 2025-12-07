
## Music Playlist API (Docker + Node.js + MongoDB)

## Table of Contents

What does this application do?

1) Requirements (What needs to be installed?)

2) MVC Architecture used in this project

3) Why MVC?

4) MongoDB Atlas (Database)

5) Connecting MongoDB Atlas with Backend

6) Running the Application using Docker

7) What is Postman? How does it help?

8) Testing the API using Postman (All Endpoints)

9) Conclusion

10) How to Run This Project (Quick Start)

11) Common Docker Commands





## 1. What Does This Application Do?

This project is a Song Playlist CRUD API that allows users to Add, View, Update, and Delete songs.
It is built using Node.js and Express and uses MongoDB to store song information like Song Name, Singer, and Movie.
The entire application is containerized using Docker, and both the API and MongoDB run as services using Docker Compose.



## 2. Requirements (What Needs to Be Installed?)

Node.js and npm

MongoDB Atlas account

Docker and Docker Compose

Postman (or any API client)

Git

## 3. MVC Architecture (Used in This Project)

This backend is built using MVC Architecture, which separates the code into four parts:

Model

Defines the data structure.
Example: Song schema (Song Name, Singer, Movie).
Stored in models/ folder.

View

Not used here because this is an API (no UI pages).

Controller

Contains logic for the API endpoints (Add, Get, Update, and Delete songs).
Stored in controllers/ folder.

Routes

Defines API paths/URLs and connects them to controller functions.
Example path: /api/songs
Stored in routes/ folder.

Database Configuration

The db.js file connects Node.js to MongoDB Atlas using mongoose.

## 4. Why MVC?

Code is clean, organized, and easy to maintain.

Makes backend development simple and scalable.

Each part has its own separate responsibility.

## 5. MongoDB Atlas (Database)

MongoDB Atlas is a cloud database service used to store the song playlist.
It saves song records such as Song Name, Singer, and Movie.
Data is stored in collections using a flexible JSON-like format.
This project connects to MongoDB Atlas using the mongoose library.
It allows secure, scalable, and fast storage for all playlist data.

## 6. Connecting MongoDB Atlas with Backend

The backend is connected to MongoDB Atlas using the mongoose library.

The db.js file contains the connection code, which links the API to the database.

This allows the application to store, update, and read song data securely from the cloud.

## 7. Running the Application using Docker

This project is fully containerized using Docker and Docker Compose.

1. Prerequisites

Ensure that Docker and Docker Compose are installed.

2. Create .env file

Copy .env.example to .env, and fill values like:

MongoDB connection string

Application port (Example: PORT=3000)

3. Build and start the containers
docker-compose up --build

4. Verify that the containers are running
docker ps

5. Access the API using Postman
http://localhost:3000/api/songs

6. Stop the containers
docker-compose down

## 8. What is Postman? How does it help?

Postman is a tool used for testing APIs.
It allows sending requests like POST, GET, PUT, and DELETE to check if the backend works correctly.
We use Postman to verify that songs are being added, fetched, updated, and deleted properly in the database without building any frontend.

## 9. Testing the API Using Postman
Create a Song (POST)
POST http://localhost:3000/api/songs


Request Body (JSON):

{
  "songName": "Naatu Naatu",
  "singer": "Rahul Sipligunj",
  "movie": "RRR"
}

Get All Songs (GET)
GET http://localhost:3000/api/songs

Get a Song by ID (GET)
GET http://localhost:3000/api/songs/<id>

Update a Song (PUT)
PUT http://localhost:3000/api/songs/<id>


Request Body (JSON):

{
  "songName": "Updated Song",
  "singer": "Updated Singer",
  "movie": "Updated Movie"
}

Delete a Song (DELETE)
DELETE http://localhost:3000/api/songs/<id>

## 10. Conclusion

This project demonstrates how to build and containerize a backend API using Node.js, Express, MongoDB Atlas, Docker, and Docker Compose.
Using MVC architecture makes the application clean and easy to maintain, while Docker ensures the API and database run consistently on any system.
Postman helps verify all CRUD operations without the need for a frontend.



## 10 ## Song Playlist CRUD API (Node.js + MongoDB + Docker)

How to Run This Project (Quick Start)

Follow these steps to run the Song Playlist CRUD API using Docker:

1) Step 1: Install Required Tools

Make sure the following are installed on your system:

Node.js and npm

Docker and Docker Compose

Git

Postman (for testing APIs)

2) Step 2: Clone the Repository
git clone <your-github-repo-link>
cd <project-folder>

3) Step 3: Configure Environment Variables

Create a .env file (copy from .env.example) and add:

MONGO_URL=your_mongodb_atlas_connection_string
PORT=3000

4) Step 4: Start Docker Containers
docker-compose up --build

5) Step 5: Verify Containers Are Running
docker ps

6) Step 6: Test the API Using Postman
http://localhost:3000/api/songs

7) Step 7: Stop Containers
docker-compose down

## 11. Common Docker Commands
Command	Description
docker-compose up --build	Build and start all services
docker-compose up -d	Start containers in background
docker-compose down	Stop and remove containers
docker logs <container_name>	View container logs
docker ps	List running containers