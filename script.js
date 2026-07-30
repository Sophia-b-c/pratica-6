class Parquimetro {

    constructor() {
        this.tempo = 0;
        this.troco = 0;
        this.valor = 0;
    }

    calcular() {
        const valor = parseFloat(document.getElementById("valor").value);
        const resultado = document.getElementById("resultado");

        if (isNaN(valor) || valor < 1 || valor > 200) {
            resultado.textContent = "valor incorreto";
            return;
        }

        let tempo = 0;
        let troco = 0;

        if (valor >= 3) {
            tempo = 120;
            troco = valor - 3;
        }

        else if (valor >= 1.75) {
            tempo = 60
            troco = valor - 1.75
        }
        else if (valor >= 1) {
            tempo = 30
            troco = valor - 1
        }

        this.valor = valor;
        this.troco = troco;
        this.tempo = tempo;

        resultado.innerHTML =
            `tempo: ${tempo} minutos <br>
        Troco R$ ${troco.toFixed(2)} `;

    }
    imprimirComprovante() {
        const comprovante = document.getElementById("comprovante");
        const agora = new Date();
        comprovante.innerHTML = `
        <h3>Comprovante</h3>
        <hr>
        <strong>Data:</strong> ${agora.toLocaleDateString()}<br>
        <strong>Hora:</strong> ${agora.toLocaleTimeString()}<br><br>
        <strong>Valor Pago:</strong> R$ ${this.valor.toFixed(2)}<br>

            <strong>Tempo:</strong> ${this.tempo} minutos<br>

            <strong>Troco:</strong> R$ ${this.troco.toFixed(2)}

            <hr>

            Obrigado por utilizar o Parquímetro!
`
    }
}
const parquimetro = new Parquimetro();

document.getElementById("valor").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        parquimetro.calcular();

    }

});