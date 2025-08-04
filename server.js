import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js"; 
import foodRouter from "./routes/foodRoutes.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

connectDB(); 

app.use("/api/food",foodRouter)



app.get("/", (req, res) => {
  res.send("It is working maccha");
});


app.listen(port, () => {
  console.log(`The server is running at http://localhost:${port}`);
});


