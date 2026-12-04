export class AlunosService {
    constructor(repository) {
        this.repository = repository;
    }
    async listarTodos() {
        return await this.repository.listarTodos();
    }
    async buscarPorId(id) {
        const aluno = await this.repository.buscarPorId(id);
        if (!aluno) {
            throw new Error("aluno não encontrado", 404);
        }
        return aluno
    }
    async criar(dados) {
        if (await this.repository.buscarPorEmail(dados.email)) {
            throw new Error("Email já cadastrado", 409);
        }
        if (await this.repository.buscarPorMatricula(dados.matricula)) {
            throw new Error("Matrícula já cadastrada", 409);
        }
        return await this.repository.criar(dados);
    }
}    