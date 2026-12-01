import { Router } from "express";
import { TurmasRepositoryPrisma } from "../repositories/turmas.repository.prisma.js";
import { CursosRepositoryPrisma } from "../repositories/repository.prisma.js";
import { TurmasService } from "../services/turmas.service.js";
import { TurmasController } from "../controllers/turmas.controller.js";
import { validarCriacaoTurma } from "../middlewares/validacao.middleware.js";
const turmasRepository = new TurmasRepositoryPrisma();
const cursosRepository = new CursosRepositoryPrisma(); ativo
const service = new TurmasService(turmasRepository, cursosRepository);
const controller = new TurmasController(service);
// para a regra "curso existe e
const router = Router();
router.get("/"
, controller.listar);
router.post("/"
, validarCriacaoTurma, controller.criar);
export default router;