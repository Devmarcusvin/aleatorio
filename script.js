// pega o visor da calculadora
const resultado = document.getElementById('resultado')

// função para inserir valores no visor
function inserir(valor) {
  if (resultado.value === '0') {
    resultado.value = valor // substitui o 0
  } else {
    resultado.value += valor // adiciona o valor
  }
}

// função para limpar o visor
function limpar() {
  resultado.value = '0'
}

// função para calcular o resultado
function calcular() {
  try {
    resultado.value = eval(resultado.value) // eval calcula a expressão
  } catch {
    resultado.value = 'Erro' // caso dê erro
  }
}
