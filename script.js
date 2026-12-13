// ===============================
// 1. Operadores aritméticos
// ===============================
function calcular(operador) {
    // Ler o que foi escrito nas caixas (vem sempre como texto)
    const texto1 = document.getElementById("numero1").value;
    const texto2 = document.getElementById("numero2").value;
    const resultadoParagrafo = document.getElementById("resultado");

    // Se alguma caixa estiver vazia, avisar e parar
    if (texto1 === "" || texto2 === "") {
        resultadoParagrafo.textContent = "Introduz os dois números.";
        return;
    }

    // Converter o texto em números
    const numero1 = Number(texto1);
    const numero2 = Number(texto2);

    // Não se pode dividir por zero
    if ((operador === "/" || operador === "%") && numero2 === 0) {
        resultadoParagrafo.textContent = "Não é possível dividir por zero.";
        return;
    }

    // Fazer a conta conforme o botão clicado
    let resultado;

    if (operador === "+") {
        resultado = numero1 + numero2;
    } else if (operador === "-") {
        resultado = numero1 - numero2;
    } else if (operador === "*") {
        resultado = numero1 * numero2;
    } else if (operador === "/") {
        resultado = numero1 / numero2;
    } else if (operador === "%") {
        resultado = numero1 % numero2;
    }

    resultadoParagrafo.textContent = "Resultado: " + resultado;
}

// ===============================
// 2. Incremento e decremento
// ===============================
let valorContador = 0;

function alterarContador(alteracao) {
    if (alteracao === 1) {
        valorContador++;   // soma 1
    } else {
        valorContador--;   // subtrai 1
    }

    document.getElementById("contador").textContent = valorContador;
}

function reiniciarContador() {
    valorContador = 0;
    document.getElementById("contador").textContent = valorContador;
}

// ===============================
// 3. Métodos do objeto Math
// ===============================
function arredondar() {
    const texto = document.getElementById("valorMath").value;

    if (texto === "") {
        document.getElementById("resultadoMath").textContent = "Introduz um número.";
        return;
    }

    // Math.round arredonda para o inteiro mais próximo
    const resultado = Math.round(Number(texto));
    document.getElementById("resultadoMath").textContent = "Math.round(): " + resultado;
}

function arredondarParaBaixo() {
    const texto = document.getElementById("valorMath").value;

    if (texto === "") {
        document.getElementById("resultadoMath").textContent = "Introduz um número.";
        return;
    }

    // Math.floor arredonda sempre para baixo
    const resultado = Math.floor(Number(texto));
    document.getElementById("resultadoMath").textContent = "Math.floor(): " + resultado;
}

// ===============================
// 4. Dado
// ===============================
function lancarDado() {
    // Math.random() dá um número entre 0 e 0.999...
    // Multiplicar por 6 e arredondar para baixo dá 0 a 5; somar 1 dá 1 a 6
    const numero = Math.floor(Math.random() * 6) + 1;

    const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

    document.getElementById("faceDado").textContent = faces[numero - 1];
    document.getElementById("resultadoDado").textContent = "Saiu o número " + numero + "!";
}