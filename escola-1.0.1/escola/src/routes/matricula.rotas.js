import { Router } from "express";
import { MatriculasRepositoryPrisma } from "../repositories/matriculas.repository.prisma.js";
import { MatriculasService } from "../services/matriculas.service.js";
import { MatriculasController } from "../controllers/matriculas.controller.js";

import { validarCriacaoMatricula } from "../middlewares/validacao.middleware.js";

const repository = new MatriculasRepositoryPrisma();
const service = new MatriculasService(repository);
const controller = new MatriculasController(service);

const router = Router();

router.post("/", validarCriacaoMatricula, controller.criarMatricula);
router.patch("/:id/nota", controller.lancarNota);