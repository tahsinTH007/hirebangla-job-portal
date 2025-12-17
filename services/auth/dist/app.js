import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth-route.js";
import { connectKafka } from "./producer.js";
const app = express();
app.use(express.json());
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
connectKafka();
app.use("/api/auth", authRoutes);
export default app;
//# sourceMappingURL=app.js.map