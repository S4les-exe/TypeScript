// Crie um array de números e uma função que retorna a soma deles.

let numeros : number[] = [1, 5, 6];

function soma (lista : number[])
{
    return lista.reduce((total, n) => total + n, 0)   
}

//array 
console.log(numeros);
console.log(soma(numeros))