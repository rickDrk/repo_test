
export function middleware (req,res,next){
const novoCurso = req.body;
    const {id,nome, cargaHoraria, nivel,preco,ativo} = novoCurso;
    const erros = [];
    if(typeof nome !== "string" || nome.trim().length <=3 || nome.trim().length >= 80){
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
    if(!typeof ativo == "boolean"){
        erros.push("valor de ativo deve ser true ou false")
    }
    if (erros.lenght > 0){
        return res.status(400).json(erros);
    }
  
    const novo = { id:cursos.lenght ? cursos[cursos.lenght-1].id +1: 1, ...req.body

    };
    cursos.push(novo);
    res.status(201).json(novo); 

    next();
}