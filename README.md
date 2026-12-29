# Job API

A small REST API for tracking job applications, built with Node.js, Express and MongoDB. Users register and log in, receive a JWT, and manage job records. Writing is restricted by role: only `admin` and `manager` can create, update or delete a job.

**Live API:** https://job-api-tau.vercel.app

This project deploys from `main` to Vercel: every push to `main` redeploys automatically.

The live deployment needs a MongoDB connection string set as `MONGODB_URI` in its Vercel project. Until that variable is set, requests that read or write data return a timeout error.

## Stack

- Node.js (ES modules), Express 5
- MongoDB with Mongoose
- JWT for auth, bcrypt for password hashing

## Endpoints

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| POST | `/api/user/register` | none | Create a user: `{ "username", "email", "password", "role" }` |
| POST | `/api/user/login` | none | Log in with `{ "email", "password" }`, returns a JWT |
| GET | `/api/user` | Bearer, `admin` or `manager` | List users |
| GET | `/api/job` | none | List all jobs |
| GET | `/api/job/:jobId` | none | Get one job |
| POST | `/api/job` | Bearer, `admin` or `manager` | Create a job: `{ "company", "position", "status" }` |
| PATCH | `/api/job/:jobId` | Bearer, `admin` or `manager` | Update a job |
| DELETE | `/api/job/:jobId` | Bearer, `admin` or `manager` | Delete a job |

Send the token as `Authorization: Bearer <token>`.

`role` is one of `user`, `manager`, `admin`. `status` is one of `pending`, `interview`, `declined`.

## Example

```bash
# register
curl -X POST https://job-api-tau.vercel.app/api/user/register \
  -H 'Content-Type: application/json' \
  -d '{"username":"ahmed","email":"ahmed@example.com","password":"secret123","role":"admin"}'

# log in
curl -X POST https://job-api-tau.vercel.app/api/user/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"ahmed@example.com","password":"secret123"}'

# create a job with the token from the login response
curl -X POST https://job-api-tau.vercel.app/api/job \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_TOKEN' \
  -d '{"company":"Acme","position":"Backend Developer","status":"pending"}'
```

## Run it locally

```bash
npm install
```

Create a `.env` in the project root:

```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
JWT_SECRET=<a long random string>
PORT=3000
```

```bash
npm start
```

The API then answers on `http://localhost:3000`.

## Project layout

```
index.js              app setup, routes, error handler
routes/               job and user routers
controllers/          request handlers
models/               Mongoose schemas for User and Job
middlewares/          verifyToken, verifyRole, asyncWrapper
utils/                connectDb, generateJWTToken, appError
```
