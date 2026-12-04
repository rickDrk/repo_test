export class MatriculaController {
    constructor(service) {
        this.service = service;
        this.listarMatriculas = this.listarMatriculas.bind(this);
        this.criarMatricula = this.criarMatricula.bind(this);
    }

    async criar(req, res) {
        res.status(201).json(await this.service.criar(req.body));
    }
    async lancarNota(req, res) {
        const { id } = req.params;
        const { nota, situacao } = req.body;
        res.json(await this.service.lancarNota(id, { nota, situacao }));
    }
}