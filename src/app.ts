import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import authRouter from "./routes/auth.route.js";
import uploadRouter from "./routes/upload.route.js";
import generateRouter from "./routes/message.route.js";
import historyRouter from "./routes/history.route.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { setupSwagger } from "./config/swagger.js";

const app = express();

app.use(express.json());

app.use(cookieParser());
app.use("/api/docs", helmet({ contentSecurityPolicy: false }));
app.use(helmet());

app.use(
  cors({
    origin: "http://localhost:8080",
    credentials: true,
  }),
);

app.use("/api/auth", authRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/generate", generateRouter);
app.use("/api/history", historyRouter);

setupSwagger(app);

app.use(errorHandler);

export default app;
