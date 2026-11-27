import { Router } from "express"
import { validarCurso } from '../middlewares/validacao.middleware.js'
import { CursoController } from '../controllers/controller.js';
import { CursoService } from "../services/service.js";
import { cursosRepository } from "../repositories/repository.js";

const repository = new cursosRepository();
const service = new CursoService(repository);
const controller = new CursoController(service);

const router = Router();

router.get("/", controller.listarCursos)
router.get("/:id",  controller.buscarCursoId)
router.post("/", validarCurso,controller.criarCurso)
router.put("/:id",validarCurso,controller.atualizarCurso)

export {router as cursosRouter};