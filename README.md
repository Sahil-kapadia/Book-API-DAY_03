Book Management REST API

This project is a simple RESTful API built with Node.js and Express. It demonstrates basic CRUD operations (Create, Read, Update, Delete) for managing a list of books. The data is stored in memory using a JavaScript array, making this a good starting point for understanding how REST APIs work without setting up a database.

Features
Add a new book (POST)
Retrieve all books (GET /books)
Retrieve a book by ID (GET /books/:id)
Update a book by ID (PUT /books/:id)
Delete a book by ID (DELETE /books/:id)
In-memory data storage (no database required)

**Technologies Used**
Node.js
Express.js
Postman (for API testing)

**Prerequisites**
Before running the project, make sure you have:
Node.js installed
npm (included with Node)
Postman or any similar API client

1. Installation and Setup
Clone the repository and open the project folder:
git clone <repository-url>
cd book-management-api

Install the required dependencies:
npm install

Start the server:
node server.js

Once the server starts, it will be available at:
http://localhost:3000

2. Testing the API Using Postman
All API requests use the following base URL:
http://localhost:3000/books

1. Create a New Book (POST /books)
Method: POST
URL: http://localhost:3000/books
Body (JSON):
{
  "title": "The Name of the Wind",
  "author": "Patrick Rothfuss"
}

Expected Response:
Status 201 Created

2. Retrieve All Books (GET /books)
Method: GET
URL: http://localhost:3000/books
Expected Response:
Status 200 OK
Returns an array of all stored books.

3. Update a Book (PUT /books/:id)
Method: PUT
URL Example: http://localhost:3000/books/4
Body (JSON):
{
  "title": "The Name of the Wind (Revised Edition)"
}
Expected Response:
Status 200 OK
Returns the updated book object.

4. Delete a Book (DELETE /books/:id)
Method: DELETE
URL Example: http://localhost:3000/books/4
Expected Response:
Status 204 No Content

Name:-Sahil Vinodkumar Kapadia
Gmail:-sahilkapadia27@gmail.com
linkedin:-www.linkedin.com/in/sahilkapadia2709
