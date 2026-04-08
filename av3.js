const livros = require("./ler.json")

function criaArquivo(obj){
   const dadosJSON = JSON.stringify(obj)
   const fs = require("fs")
   fs.writeFileSync("ler.json", dadosJSON)
}

function mostrarlivros(listas){
    console.log("-----ESTOQUE DE LIVROS-----")
    listas.forEach((livro)=> {
        console.log(`${livro.titulo} -- ${livro.autor} - ano: ${livro.ano} - pag: ${livro.paginas} - preço: R$ ${livro.preco.toFixed(2).replace(".",",")}`)
        console.log("Sinopse: " + livro.sinopse) 
        console.log("-------------------------------------------------------------------------")
    })
}

function addlivros(titulo, autor, ano, paginas, preco, sinopse ){ 
    livros.push({
        titulo: titulo,
        autor: autor,
        ano: ano,
        paginas: paginas,
        preco: preco,
        sinopse: sinopse
    })
    console.log("-- LIVRO ADICIONADO COM SUCESSO --")
    console.log("-------------------------------------------------------------------------")
}


function filtrarPorPreco(precoMaximo) {
    return livros.filter((livro) => livro.preco < precoMaximo)
}
function aplicarDesconto(porcentagemDesconto) {
    return livros.map((livro) => ({
        ...livro, 
        preco: livro.preco * (1 - porcentagemDesconto)
    }))
}

addlivros("O Iluminado (The Shining)", "Stephen King", 1977, 464, 80, "O filme O Iluminado (The Shining), dirigido por Stanley Kubrick e lançado em 1980, é um clássico do terror psicológico baseado no livro homônimo de Stephen King.")

mostrarlivros(livros)

console.log("\n=== LIVROS COM PREÇO < R$100 ===")
let livrosFiltrados = filtrarPorPreco(100)
mostrarlivros(livrosFiltrados)

console.log("\n=== LIVROS COM 10% DE DESCONTO ===")
let livrosDesconto = aplicarDesconto(0.10) 
mostrarlivros(livrosDesconto)
criaArquivo(livros)