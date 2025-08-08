// Variável 'nivel' guarda resultado da função 'rankRatio', que recebe seus parâmetros 'vitorias:numero, derrotas:numero'
let nivel = rankRatio(117,55)
// Guarda o valor numérico resultante de 'nivel' antes de ser modificado posteriormente
let saldoVitorias = nivel

// Função que subtrai o número de vitorias com o de derrotas (número padrão = 0)
function rankRatio(vitorias = 0,derrotas = 0) {
    let resultado = vitorias - derrotas
    return resultado
}
// Exibe a mensagem de saída
function exibirMensagem(){
    console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`)
}

// 'nivel' compara o valor, se true, atribui uma classificação, caso false (valor não numérico), exibe mensagem de erro
// Função é chamada a cada verificação, exibe a mensagem somente se alguma verificação retornar true
if(nivel<=10){
    nivel = "Ferro"
    exibirMensagem()
} else if(nivel>=11 && nivel<=20) {
    nivel = "Bronze"
    exibirMensagem()
} else if(nivel>=21 && nivel<=50) {
    nivel = "Prata"
    exibirMensagem()
} else if(nivel>=51 && nivel<=80) {
    nivel = "Ouro"
    exibirMensagem()
} else if(nivel>=81 && nivel<=90) {
    nivel = "Diamante"
    exibirMensagem()
} else if(nivel>=91 && nivel<=100) {
    nivel = "Lendário"
    exibirMensagem()
} else if(nivel>=101) {
    nivel = "Imortal"
    exibirMensagem()
} else {console.log("O valor inserido é inválido!")}