import { cursos } from "../dados/cursos.js" 
import { CursoService } from "../services/service.js";

export class CursoController {
    constructor(){
        this.service = service
        this.atualizarCurso = this.atualizarCurso.bind(this)
        this.buscarCursoId = this.buscarCursoId.bind(this)
        this.criarCurso = this.criarCurso.bind(this)
        this.listarCursos = this.listarCursos.bind(this)
    }
    async listarCursos(req,res){
        res.json(await this.service.listarTodos);
    }

    async buscarCursoId(req,res){
        const id = Number(req.params.id);
        res.json(await this.service.buscarPorId);
    }

    async criarCurso(req,res){
        const dados = req.body
        const novo = await this.service.criar(dados);
        res.status(201).json(novo);
    };

   async atualizarCurso(req,res){
        const id = Number(req.params.id);
        const curso = cursos.find(c => c.id === id);
        if (!curso) {
            return res.status(404).json({ error: "Curso não encontrado" });
        } else {
            const { nome, cargaHoraria, nivel, preco, ativo } = req.body;
            curso.nome = nome;
            curso.cargaHoraria = cargaHoraria;
            curso.nivel = nivel;
            curso.preco = preco;
            curso.ativo = ativo;
            res.status(200).json(curso);
        }
    };

}