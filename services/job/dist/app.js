import express from "express";
import cors from "cors";
import jobRoutes from "./routes/job.js";
import { connectKafka } from "./producer.js";
const app = express();
app.use(cors({
    origin: [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://your-production-domain.com",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept"],
    credentials: true,
    optionsSuccessStatus: 200,
}));
app.use(express.json());
connectKafka();
app.use("/api/job", jobRoutes);
export default app;
//# sourceMappingURL=app.js.map