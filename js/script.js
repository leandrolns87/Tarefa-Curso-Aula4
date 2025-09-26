// Esta é a nova função que será chamada quando o botão for clicado.
function calcularMediaPonderada() {
    // 1. OBTER OS VALORES DOS CAMPOS DE ENTRADA
    let valor1String = document.getElementById('valor1').value;
    let valor2String = document.getElementById('valor2').value;

    // 2. CONVERTER OS VALORES DE TEXTO PARA NÚMERO
    let valor1 = parseFloat(valor1String);
    let valor2 = parseFloat(valor2String);

    // 3. VERIFICAR SE OS VALORES SÃO NÚMEROS VÁLIDOS (boas práticas)
    if (isNaN(valor1) || isNaN(valor2)) {
        alert("Por favor, digite valores numéricos válidos em ambos os campos.");
        return; 
    }

    // 4. REALIZAR O CÁLCULO DA MÉDIA PONDERADA (Pesos 4 e 6)
    const peso1 = 4;
    const peso2 = 6;
    const somaDosPesos = peso1 + peso2; // 10
    
    // Cálculo: (Valor1 * Peso1 + Valor2 * Peso2) / (Peso1 + Peso2)
    let media = (valor1 * peso1 + valor2 * peso2) / somaDosPesos;

    // 5. EXIBIR O RESULTADO NA PÁGINA (Formatado com 2 casas decimais)
    document.getElementById('resultado').innerHTML = "A média ponderada é: " + media.toFixed(2);
}