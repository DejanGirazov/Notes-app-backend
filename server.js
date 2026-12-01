import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import connectDB from "./MongoDB/connectDb.js";
import authRoutes from "./routes/authRoutes.js";
import sectionRoutes from "./routes/sectionRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import sectionNotesRoutes from "./routes/sectionNotesRoutes.js";
import listEntryRoutes from "./routes/listEntryRoutes.js";
import listRoutes from "./routes/listRoutes.js";


dotenv.config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());

app.use("/api/auth", authRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/section-notes", sectionNotesRoutes);
app.use("/api/list-entries", listEntryRoutes);
app.use("/api/lists", listRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};
startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});

