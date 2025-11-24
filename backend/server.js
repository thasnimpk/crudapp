import express from "express";
import connectdb from "./database/connect.js";
import cors from "cors";
import dotenv from "dotenv";
import router from "./Routes/admin.js";

dotenv.config();
const app = express();

connectdb

app.use(express.json());


app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);



app.use("/Admin", router);

app.listen(5000, () => {
  console.log(" Server started successfully ");
});


