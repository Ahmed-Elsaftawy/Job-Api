import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { connectDb } from "./utils/connectDb.js";
import { log } from "console";
import { router } from "./routes/job-route.js";
import { userRouter } from "./routes/user-route.js";
config();
const app = express();

app.use(cors())
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        name: 'Job API',
        status: 'ok',
        description: 'REST API for tracking job applications. JWT auth, role-based write access.',
        docs: 'https://github.com/Ahmed-Elsaftawy/Job-Api#readme',
        endpoints: {
            users: '/api/user - POST /register, POST /login, GET / (admin or manager)',
            jobs: '/api/job - GET /, GET /:jobId, POST / (admin or manager), PATCH /:jobId (admin or manager), DELETE /:jobId (admin or manager)'
        }
    });
});

app.use('/api/job', router);
app.use('/api/user', userRouter)


app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({ status: error.status || "Error", message: error.message });
})

const port = process.env.PORT;

const start = async () => {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || process.env.MONOGDB_URI;
    if (!mongoUri) {
        console.error('No MongoDB connection string found. Set MONGODB_URI in the environment.');
    } else {
        await connectDb(mongoUri);
    }
    app.listen(port, () => {
        log(`listen from ${port}`)
    })
}

start();

export default app;
