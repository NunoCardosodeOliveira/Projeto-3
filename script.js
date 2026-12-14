// ===============================
// 1. Operadores aritméticos
// ===============================
// Esta função é chamada pelos botões da calculadora no HTML.
// Cada botão envia o seu operador, por exemplo: onclick="calcular('+')".
function calcular(operador) {
    // getElementById procura no HTML o elemento com esse id.
    // .value lê o que foi escrito na caixa (vem sempre como texto).
    const texto1 = document.getElementById("numero1").value;
    const texto2 = document.getElementById("numero2").value;
    const resultadoParagrafo = document.getElementById("resultado");

    // Se alguma caixa estiver vazia, avisar e parar.
    // O "return" faz a função terminar aqui, o código abaixo não corre.
    if (texto1 === "" || texto2 === "") {
        resultadoParagrafo.textContent = "Introduz os dois números.";
        return;
    }

    // Number() converte o texto em número.
    // Isto é preciso porque "2" + "3" (texto) daria "23" e não 5.
    const numero1 = Number(texto1);
    const numero2 = Number(texto2);

    // Não se pode dividir por zero.
    // Sem esta verificação, 5 / 0 daria Infinity e 5 % 0 daria NaN.
    // O "||" significa "ou": a condição é verdadeira se o operador for / ou %.
    if ((operador === "/" || operador === "%") && numero2 === 0) {
        resultadoParagrafo.textContent = "Não é possível dividir por zero.";
        return;
    }

    // Fazer a conta conforme o botão clicado.
    // O "let" é usado porque o valor de "resultado" só é definido mais abaixo.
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
        // % dá o resto da divisão. Exemplo: 7 % 3 dá 1.
        resultado = numero1 % numero2;
    }

    // textContent muda o texto que aparece no parágrafo da página.
    resultadoParagrafo.textContent = "Resultado: " + resultado;
}

// ===============================
// 2. Incremento e decremento
// ===============================
// Esta variável está fora das funções para guardar o valor
// entre um clique e o seguinte.
let valorContador = 0;

// Os botões do HTML chamam esta função com +1 ou -1.
function alterarContador(alteracao) {
    if (alteracao === 1) {
        valorContador++;   // incremento: soma 1 (o mesmo que valorContador = valorContador + 1)
    } else {
        valorContador--;   // decremento: subtrai 1 (o mesmo que valorContador = valorContador - 1)
    }

    // Mostrar o novo valor na página.
    document.getElementById("contador").textContent = valorContador;
}

function reiniciarContador() {
    // Voltar a pôr o contador a 0 e mostrar na página.
    valorContador = 0;
    document.getElementById("contador").textContent = valorContador;
}

// ===============================
// 3. Métodos do objeto Math
// ===============================
// O objeto Math já vem incluído no JavaScript e tem métodos para fazer
// operações matemáticas. Não precisamos de o criar.
function arredondar() {
    const texto = document.getElementById("valorMath").value;

    // Se a caixa estiver vazia, avisar e parar.
    if (texto === "") {
        document.getElementById("resultadoMath").textContent = "Introduz um número.";
        return;
    }

    // Math.round arredonda para o inteiro mais próximo.
    // Exemplos: 2.4 dá 2 e 2.6 dá 3.
    const resultado = Math.round(Number(texto));
    document.getElementById("resultadoMath").textContent = "Math.round(): " + resultado;
}

function arredondarParaBaixo() {
    const texto = document.getElementById("valorMath").value;

    // Se a caixa estiver vazia, avisar e parar.
    if (texto === "") {
        document.getElementById("resultadoMath").textContent = "Introduz um número.";
        return;
    }

    // Math.floor arredonda sempre para baixo.
    // Exemplos: 2.9 dá 2 e -2.1 dá -3.
    const resultado = Math.floor(Number(texto));
    document.getElementById("resultadoMath").textContent = "Math.floor(): " + resultado;
}

// ===============================
// 4. Dado
// ===============================
function lancarDado() {
    // Passo a passo:
    // Math.random()      dá um número entre 0 e 1 (pode ser 0, mas nunca chega a 1)
    // Math.random() * 6  dá um número entre 0 e 6 (nunca chega a 6)
    // Math.floor(...)    arredonda para baixo, ficando um inteiro de 0 a 5
    // + 1                passa a ser um inteiro de 1 a 6, como num dado
    const numero = Math.floor(Math.random() * 6) + 1;

    // Lista (array) com os caracteres das 6 faces do dado.
    // As posições da lista começam em 0, não em 1.
    const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

    // Se saiu o 1, usamos a posição 0; se saiu o 6, usamos a posição 5.
    // Por isso se faz numero - 1.
    document.getElementById("faceDado").textContent = faces[numero - 1];
    document.getElementById("resultadoDado").textContent = "Saiu o número " + numero + "!";
}
