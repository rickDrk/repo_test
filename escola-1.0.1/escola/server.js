import express from "express";
import cursosRouter from "./src/routes/index.rotas.js";

const app = express();

app.use(express.json());
app.use(cursosRouter);

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
