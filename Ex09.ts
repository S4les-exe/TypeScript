//Crie uma função mostrarAluno que recebe um Aluno e retorna:
//"Nome: X, Idade: Y"

type Aluno = {
    nome: string, 
    idade: number;
}

const aluno : Aluno = {
    nome : "João Repeteco",
    idade : 18
};

function MostrarAluno(aluno:Aluno)
{
    return 'Nome: ${aluno.nome}, idade: ${idade}';
}

console.log(MostrarAluno(aluno));

