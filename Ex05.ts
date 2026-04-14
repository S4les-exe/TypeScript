//Crie uma função saudacao que recebe um nome opcional e retorna:
//"Olá, visitante" se não tiver nome
//"Olá, [nome]" se tiver


// ? -> fala que o parametro nome pode vir vazio 
function saudacao (nome? : string ) 
{
    if(!nome)
    {
        console.log("Ola, visitante");
    }
    else{
         console.log("Ola, " + nome);
    }

    // ou 
    //return nome? "Ola, " + nome : "Ola, visitante";
}

console.log(saudacao());



