export class AlunosController {
    constructor(service) {
    this.service = service;
    this.listarAlunos = this.listarAlunos.bind(this);
    this.buscarAlunoId = this.buscarAlunoId.bind(this);
    this.criarAluno = this.criarAluno.bind(this);
    }
    async listarAlunos(req, res) {
        res.json(await this.service.listarTodos());
    }
    async buscarAlunoId(req, res) {
        const { id } = req.params;
        try {
            const aluno = await this.service.buscarPorId(id);
            res.json(aluno);
        } catch (error) {
            res.status(error.status || 500).json({ message: error.message });
        }
    }
    async criarAluno(req, res) {
        const dados = req.body;
        try {
            const aluno = await this.service.criar(dados);
            res.status(201).json(aluno);
        } catch (error) {
            res.status(error.status || 500).json({ message: error.message });
        }
    }
}