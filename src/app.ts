import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";
import { usersTable } from "./db/schema/users";
import { db } from "./db";
import { get } from "https";

export const app = express();

const corsOptions = {
  origin: ["http://localhost:3000"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "PH",
  });
});

app.get("/api/users", async (_req: Request, res: Response) => {
  const users = await db.select().from(usersTable);
  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    data: users,
  });
});
