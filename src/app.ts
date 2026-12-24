import cookieParser from "cookie-parser";
import cors, { type CorsOptions } from "cors";
import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRoutes } from "./modules/users/users.routes";

export const app: Application = express();

const corsOptions: CorsOptions = {
  origin: ["http://localhost:3000"],
  optionsSuccessStatus: 200,
};

// Global middleware
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "PH",
  });
});

// API routes
app.use("/api/users", userRoutes);
