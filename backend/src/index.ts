import express from "express";
import cors from "cors";
import { log } from "./utils/logger";
import categoryRoutes from "./routes/category";
import subcategoryRoutes from "./routes/subcategory";
import addonRoutes from "./routes/addon";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/category", categoryRoutes);
app.use("/subcategory", subcategoryRoutes);
app.use("/addon", addonRoutes);
app.listen(3000, "0.0.0.0", () => log("server running on 3000"));
