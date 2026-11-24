import express from "express";
import {cursos} from "./src/dados/cursos.js";

const app = express();

app.use(express.json());

app.get("/", (req, resp)=>{
    resp.send("Ola Mundo!");
});

app.get("/cursos", (req, resp)=>{
    resp.json(cursos); 
});

app.get("/cursos/:id", (req, res)=>{
    const id = Number(req.params.id);
    const curso = cursos.find(c => c.id === id);
    if (!curso) {
        res.status(404).json({ error: "Curso não encontrado" });
    }
    res.json(curso);
});
app.post("/cursos", (req, res)=>{
    const {nome,cargaHoraria,nivel,preco,ativo} = req.body;
    const erros = [];
    if(nome.trim().length <=3 || nome.trim().length >= 80){
        erros.push("O nome do curso deve ser uma string entre 3 e 80 caracteres.");
    }
    if(cargaHoraria <= 20 || cargaHoraria >= 400){
        erros.push("A carga horária deve ser um número positivo entre 20 e 400.");
    }
    if(!["BASICO", "INTERMEDIARIO", "AVANCADO"].includes(nivel)){
        erros.push("O nível do curso deve ser 'BASICO', 'INTERMEDIARIO' ou 'AVANCADO'.");
    }
    if(preco < 0){
        erros.push("o preco deve ser um número maior que 0");
    }
    if(!typeof ativo == Boolean){
        erros.push("valor de ativo deve ser true ou false")
    }
    if (!erros.lenght == 0){
        return res.status(400).json(erros);
    }
    const novo = { id:cursos.lenght ? cursos[cursos.lenght-1].id +1: 1, ...req.body
    };
    cursos.push(novo);
    res.status(201).json(novo); 
})
app.put("/cursos/:id"),(req,res) => {
    const id = Number(req.params.id)
    const curso = cursos.find(c => c.id === id)
    if (!curso){
        res.status(404).json({Erro:"Curso não encontrado"});
    }
    const erros = [];
    if(nome.trim().length <=3 || nome.trim().length >= 80){
        erros.push("O nome do curso deve ser uma string entre 3 e 80 caracteres.");
    }
    if(cargaHoraria <= 20 || cargaHoraria >= 400){
        erros.push("A carga horária deve ser um número positivo entre 20 e 400.");
    }
    if(!["BASICO", "INTERMEDIARIO", "AVANCADO"].includes(nivel)){
        erros.push("O nível do curso deve ser 'BASICO', 'INTERMEDIARIO' ou 'AVANCADO'.");
    }
    if(preco < 0){
        erros.push("o preco deve ser um número maior que 0");
    }
    if(!typeof ativo == Boolean){
        erros.push("valor de ativo deve ser true ou false")
    }
    if (erros.lenght > 0){
        return res.status(400).json(erros);
    }
      else{
        const{nome,cargaHoraria,nivel,preco,ativo} = req.body;
        curso.nome = nome;
        curso.cargaHoraria = cargaHoraria
        curso.nivel = nivel
        curso.preco = preco
        curso.ativo = ativo
        res.status(200).json(curso)
    }
}

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
