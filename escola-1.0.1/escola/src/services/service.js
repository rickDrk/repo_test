import { cursosRepository } from "../repositories/repository.js";

export class CursoService {
    constructor(){
        this.repository = new cursosRepository();
    }
    async listarTodos(){
        return await this.repository.listarTodos();
    }
    async buscarPorId(id){
        const curso = await this.repository.buscarPorId(id);
        if (!curso){
            throw new Error("ID não encontrado")
        }
        return curso
    }
    async buscarPorNome(nome){
        return await this.repository.buscarPorNome(nome)
    }
    async criar(dados){
        const cursoExistente = await this.buscarPorNome(dados.nome)
        if (cursoExistente) {
            throw new Error ("Curso já existe")}
        if (dados.ativo && dados.preco == 0){
            throw new Error ("Curso ativo não pode ter valor nulo")
        }
        return await this.repository.criar(dados)
    }
    async atualizar (id,dados){
        const cursoExistente = await this.buscarPorId(dados.id)
        if (cursoExistente){
            throw new Error ("Curso já existe")
        }
        return await this.repository.atualizar(id,dados)
    }

}

