import express from "express";
import helmet from "helmet";
import routes from "./src/routes/index.js";
import mongoose from "mongoose";
import { ENV } from "./src/constants/index.js";
import chalk from "chalk";
import cors from "cors";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());


mongoose.connect(`mongodb+srv://${ENV.DB_USER}:${ENV.DB_PASS}@asadclustor.1muutn6.mongodb.net/?appName=AsadClustor`)
mongoose.connection.on("connected", () => {
    console.log(chalk.white.bgBlueBright("---- Connected to MongoDB ----"));
});

app.use("/api", routes);

const PORT = ENV.port || 3000;
 
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});