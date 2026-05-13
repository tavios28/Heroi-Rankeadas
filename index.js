let heroi = "Thor"
let ranqueada = Rankeadas(300, 175)
let saldos = nivelRankeadas(ranqueada)


console.log(`O herói ${heroi} tem de saldo de vitórias ${ranqueada} está no nível de ${saldos}`)


function Rankeadas(vitorias, derrotas) {
    return vitorias - derrotas
}

function nivelRankeadas(saldo) {
    if (saldo <= 10) {
        return "Ferro"
    } else if (saldo <= 20) {
        return "Bronze"
    } else if (saldo <= 50) {
        return "Prata"
    } else if (saldo <= 80) {
        return "Ouro"
    } else if (saldo <= 90) {
        return "Diamante"
    } else if (saldo <= 100) {
        return "Lendário"
    } else {
        return "Imortal"
    }
}