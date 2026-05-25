class Parquimetro {
    constructor(valorHora) {
        this.valorHora = valorHora;
        this.tempo = null;
        this.troco = null;
    }

    calcularTempo() {
        if (this.valorHora >= 1 && this.valorHora < 1.75) {
            return this.tempo = "30 minutos";
        } else if (this.valorHora >= 1.75 && this.valorHora < 3) {
            return this.tempo = "60 minutos";
        } else if (this.valorHora >= 3) {
            return this.tempo = "120 minutos";
        } else {
            return this.tempo = "Valor insuficiente";
        }
    }

    calcularTroco() {
        if (this.tempo === "30 minutos") {
            return this.troco = this.valorHora - 1;
        } else if (this.tempo === "60 minutos") {
            return this.troco = this.valorHora - 1.75;
        } else if (this.tempo === "120 minutos") {
            return this.troco = this.valorHora - 3;
        } else {
            return this.troco = 0;
        }
    }

    exibirResultado() {
        if (this.tempo === "Valor insuficiente") {
            document.getElementById("resultado").innerHTML = "Valor insuficiente.";
            document.getElementById("resultado").className = "erro";
        } else {
            document.getElementById("resultado").innerHTML = `Tempo: ${this.tempo} <br> Troco: R$ ${this.troco.toFixed(2)}`;
            document.getElementById("resultado").className = "sucesso";
        }
    }
}

function calcular() {
    const valorHora = parseFloat(document.getElementById("valorHora").value);
    if (isNaN(valorHora)) {
        document.getElementById("resultado").innerHTML = "Por favor, insira um valor válido.";
        document.getElementById("resultado").className = "erro";
        return;
    }
    const parquimetroObj = new Parquimetro(valorHora);
    parquimetroObj.calcularTempo();
    parquimetroObj.calcularTroco();
    parquimetroObj.exibirResultado();
    document.getElementById("valorHora").value = "";
}

document.getElementById("calcularTempo").addEventListener("click", calcular);

document.addEventListener("keydown", function(evento) {
    if (evento.key === "Enter") {
        calcular();
    }
});