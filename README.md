# Notes API (Node.js + Express + MongoDB)

A REST API with user signup/login (JWT) where each user can create, read, update and delete only their own notes.

## Setup
1. Install Node.js and MongoDB (local) or create a free MongoDB Atlas cluster.
2. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
3. Run:
```
npm install
npm run dev
```
Server: http://localhost:5000

## Endpoints
| Method | URL | Auth | Body |
|---|---|---|---|
| POST | /api/auth/signup | no | name, email, password |
| POST | /api/auth/login | no | email, password |
| GET | /api/notes | yes | - |
| POST | /api/notes | yes | title, content |
| PUT | /api/notes/:id | yes | title, content |
| DELETE | /api/notes/:id | yes | - |

Send the token as header: `Authorization: Bearer <token>`

## Try it
Use Postman or the VS Code "Thunder Client" extension:
1. POST `/api/auth/signup` with JSON `{"name":"Akshayaa","email":"a@test.com","password":"123456"}` and copy the `token`.
2. POST `/api/notes` with header `Authorization: Bearer <token>` and JSON `{"title":"First note","content":"Hello"}`.
3. GET `/api/notes` with the same header to see your notes.

## Push to GitHub
```
git init
git add .
git commit -m "Add Notes API"
git branch -M main
git remote add origin https://github.com/Akshayaa2506/notes-api.git
git push -u origin main
```
Never upload your `.env` file (it is already in `.gitignore`).
