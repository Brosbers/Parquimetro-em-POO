class Parquimetro {
    
    constructor(valor){
        this.valor = valor;
        this.tempo = 0;
        this.troco = 0;
        this.valido = true;
    }

calcular() {

    if(this.valor <1) {
        this.valido = false;
    }

    else if(this.valor < 1.75) {
        this.tempo = 30;
        this.troco = this.valor - 1;
    }
    
    else if(this.valor < 3) {
        this.tempo = 60;
        this.troco = this.valor - 1.75;
    }

    else {
        this.tempo = 120;
        this.troco = this.valor - 3;
    }
    
}
}
const botao = document.getElementById("calcular");

botao.addEventListener("click", function() {
    const valorDigitado = parseFloat(document.getElementById("valor").value);
    const resposta = document.getElementById("resultado");
    
    if (isNaN(valorDigitado)) {
        resposta.innerText = "Digite um valor válido";
        return;
    }

const parquimetro = new Parquimetro(valorDigitado);

parquimetro.calcular();

    if (!parquimetro.valido) { //O ! significa "Se o valor de parquimetro NÃO for Valido", execute a mensagem "Valor Insuficiente" 
        resposta.innerText = "Valor Insuficiente";
    }
    
    else {
        resposta.innerText = "Tempo: " + parquimetro.tempo + " minutos | Troco: R$ " + parquimetro.troco.toFixed(2);
    }
})


