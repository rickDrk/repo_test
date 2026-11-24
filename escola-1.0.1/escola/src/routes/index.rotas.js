import {Router} from "express"
import {cursosRouter} from "./curso.rotas.js"

const router = Router();
router.use ("/cursos", cursosRouter)

export default router;