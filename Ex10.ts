// Crie um tipo Produto com:
// nome (string)
// preco (number)
// emPromocao (boolean)
// Crie uma função calcularPrecoFinal que:
// recebe um produto
// se estiver em promoção → aplica 10% de desconto
// retorna o preço final

type Produto = {
    nome : string;
    preco : number;
    emPromocao : boolean;
};

function calcularPrecoFinal(produto: Produto)
{
    if(produto.emPromocao)
    {
        return produto.preco * 0.9;
    }
    return produto.preco;
}
const produto = {
    nome: "Mouse",
    preco: 100,
    emPromocao: true
};

console.log(calcularPrecoFinal(produto));
