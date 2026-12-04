export class MatriculaService {
    constructor(matriculaRepository, alunosRepository, turmaRepository) {
        this.repository = matriculaRepository;
        this.alunosRepository = alunosRepository;
        this.turmasRepository = turmasRepository;
    }
    async criar(dados) {
        const aluno = await this.alunosRepository.buscarPorId(dados.alunoId);
        if (!aluno) throw new Error("Aluno não encontrado",404);
        const turma = await this.turmasRepository.buscarPorId(dados.turmaId);

        if (!turma) throw new Error("Turma não encontrada",404);
        if (!turma.curso.ativo) throw new Error("Não é possível matricular em uma turma de curso inativo",422);
        if ( await this.repository.buscarPorAlunoTurma(dados.alunoId, dados.turmaId)) {
            throw new Error("Aluno já matriculado nesta turma",409);
        }
        const ativas = await this.repository.contarAtivasNaTurma(dados.turmaId);
        if (ativas >= turma.vagas) throw new Error("Turma lotada",422);
        return await this.repository.criar(dados);
    }
    async lancarNota (id, {nota, situacao}) {
        const matricula = await this.repository.buscarPorId(id);
        if (!matricula) throw new Error("Matrícula não encontrada",404);
        if (matricula.situacao === "TRANCADO") throw new Error("Não é possível lançar nota em matrícula trancada",422);
        const novaSituacao = situacao || matricula.situacao
        const notaFinal = nota ?? matricula.nota
        if (novaSituacao === "APROVADO" && (notaFinal ?? 0) < 6 ) {
            throw new Error("Não é possível aprovar aluno com nota menor que 6",422);
        }
        return this.repository.atualizar(id, {nota: notaFinal, situacao: novaSituacao});
    }

}