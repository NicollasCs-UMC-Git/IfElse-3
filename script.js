function calcularIMC() {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {   // Aqui usei o isNan, é uma forma de garantir que o valor informado seja valor numerico, tornando calculo mais preciso
    resultado.innerHTML = "❌ Por favor, insira valores válidos para peso e altura.";
    return;
  }

  const imc = peso / (altura * altura);
  let classificacao = "";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else if (imc < 35) {
    classificacao = "Obesidade grau I";
  } else if (imc < 40) {
    classificacao = "Obesidade grau II";
  } else {
    classificacao = "Obesidade grau III (mórbida)";
  }

  resultado.innerHTML = `✅ Seu IMC é: ${imc.toFixed(2)}<br>Classificação: ${classificacao}`;
}
