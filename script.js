const listaStudenti = [
    {
        nome: "luca",
        eta: 22,
        esami: 0,
    },
        {
        nome: "fabio",
        eta: 22,
        esami: 0,
    },
        {
        nome: "luigi",
        eta: 22,
        esami: 0,
    },
        {
        nome: "franco",
        eta: 22,
        esami: 0,
    }
]

function numeriRandom() {
    return Math.floor(Math.random() * 10)
}
listaStudenti.forEach(studente => {
    if(studente.esami === 0){
    studente.esami = numeriRandom()
}
  
});

const listaEsami = listaStudenti.map((nuovalista =>{
    return {
        nome: nuovalista.nome,
        eta: nuovalista.eta,
        esami: nuovalista.esami,
    }
} ))
console.log(listaEsami)

