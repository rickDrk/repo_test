import { Router } from "express";   

import { AlunosRepositoryPrisma } from "../repositories/alunos.repository.prisma.js";
import { AlunosService } from "../services/alunos.service.js";
import { AlunosController } from "../controllers/alunos.controller.js";

import { validarCriacaoAluno } from "../middlewares/validacao.middleware.js";

const repository = new AlunosRepositoryPrisma();
const service = new AlunosService(repository);
const controller = new AlunosController(service);

const router = Router();

router.get("/", controller.listarAlunos);
router.get("/:id", controller.buscarAlunoId);
router.post("/", validarCriacaoAluno, controller.criarAluno);

export { router as alunosRouter };
