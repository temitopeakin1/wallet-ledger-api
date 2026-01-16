import dotenv from "dotenv";
import { Request, Response } from "express";
import app from "./app";

dotenv.config();

const port = Number(process.env.PORT) || 3000;

app.get("/", (req: Request, res: Response) => {
  return res.status(200).send(`Server running on port ${port}`);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
