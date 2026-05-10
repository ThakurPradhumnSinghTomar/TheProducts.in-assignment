import express, { Request, Response } from "express";
import cors from "cors";

import dashboardrouter from "./routes/dashboard.js";
import devrouter from "./routes/developers.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true
}));

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.send("TS backend running 🚀");
});

app.use("/dashboard", dashboardrouter);
app.use("/developers", devrouter);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});