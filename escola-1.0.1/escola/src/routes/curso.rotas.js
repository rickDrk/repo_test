import { Router } from "express"
import { validarCurso } from '../middlewares/validacao.middleware.js'
import { atualizarCurso, listarCursos,criarCurso,buscarCursoId } from '../controllers/controller.js';

const router = Router();

router.get("/", listarCursos)
router.get("/:id",  buscarCursoId)
router.post("/", criarCurso)
router.put("/:id",validarCurso,atualizarCurso)

export {router as cursosRouter};