import {Router} from "express";

import { CursosRepositoryPrisma } from "../repositories/repository.prisma.js";
import { CursosService } from "../services/service.js";
import { CursosController } from "../controllers/controller.js";

import {validarCurso} from "../middlewares/validacao.middleware.js";


const respository = new CursosRepositoryPrisma();
const service = new CursosService(respository);
const controller = new CursosController(service);

const router = Router(); //um mini-app só de rotas

router.get("/", controller.listarCursos);
router.get("/:id", controller.buscarCursoId);
router.post("/", validarCurso, controller.criarCurso);
router.put("/:id", validarCurso, controller.atualizarCurso);

export { router as cursosRouter };