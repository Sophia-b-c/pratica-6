class Parquimetro {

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
        resultado.innerHTML =
            `tempo: ${tempo} minutos <br>
        Troco R$ ${troco.toFixed(2)} `;

    }
}
const parquimetro = new Parquimetro();

document.getElementById("valor").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        parquimetro.calcular();

    }

});