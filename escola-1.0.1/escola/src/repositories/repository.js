import { cursos as sementeCursos} from "../dados/cursos.js"

export class cursosRepository {
    constructor() {
        this.cursos = [...sementeCursos];
        this.proximoId = this.cursos.reduce((m,c) =>Math.max(c,c.id),0)+ 1;
    }
    async listarTodos() {
        return this.cursos
    }
    async buscarPorId(id){
        return this.cursos.find((c)=> c.id === id) ?? null
    }
    async buscarPorNome(nome){
        const alvo = nome.trim().toLowerCase();
        const resultado = this.cursos.find((c)=> c.nome.trim().toLowerCase() === alvo)
        return this.cursos.find((c)=> c.nome.trim().toLowerCase() == alvo) ?? null
    }
    pegarMaiorId (lista){
        if (lista.lenght === 0) return 0;
        return Math.max(...lista.map((item)=> item.id))
    }
    criar(dados){
        const maiorId = this.pegarMaiorId(this.cursos)
        this.proximoId = maiorId + 1
        const novo = {id: this.proximoId++, ...dados}
        this.cursos.push(novo);
        return novo
    }
    async atualizar(id,dados){
        const curso =  await this.buscarPorId(id);
        if(!curso){
            throw new Error("Curso não encontrado")
        }
        curso = {id: curso.id, ...dados};
        return curso
    }

}