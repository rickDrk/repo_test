import {Router} from "express";
import { cursosRouter } from "./curso.rotas.js";
import { turmasRouter } from "./turmas.rotas.js";

const router = Router();
router.use("/cursos", cursosRouter);
router.use("/turmas", turmasRouter);

export default router;