import express from "express";
import dotenv from "dotenv";
import connectDb from "./db/connectionDb.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import routes from "./routes/index.js";
const app = express();

dotenv.config();

const PORT = process.env.PORT || 8000;

connectDb();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/gmail/v1/api", routes);

app.listen(PORT, () => {
  console.log(`server running at port ${PORT}`);
});
