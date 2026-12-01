const prompt = require("prompt-sync")()

const cidadeDesejada = prompt("Digite a cidade do show do BTS (ex: Sao Paulo, Los Angeles, Londres): ")
const diasParaShow = Number(prompt("Quantos dias faltam para o show?: "))
const tipoIngresso = prompt("Status do ingresso (comprado, pendente, nenhum): ")

function calcularUrgencia(dias) {
  return dias * 2
}

function calcularAlerta(urgencia) {
  if (urgencia <= 10) {
    return "URGENTE: O show é muito logo! Prepare o lightstick!"
  } else {
    return "Ainda há tempo de se planejar com calma."
  }
}

function calcularStatusIngresso(ingresso) {
  let mensagemStatus = ""

  switch (ingresso.toLowerCase()) {
    case "comprado":
      mensagemStatus = "Ingresso garantido! Bora curtir o OT7!"
      break
    case "pendente":
      mensagemStatus = "Atenção: Verifique os prazos e garanta seu lugar!"
      break
    case "nenhum":
      mensagemStatus = "Alerta: Corra para garantir seu ingresso antes que esgote!"
      break
    default:
      mensagemStatus = "Status de ingresso não reconhecido."
  }

  return mensagemStatus
}

function montarCalendario(cidade, dias, ingresso) {
  const urgencia = calcularUrgencia(dias)
  const alertaTempo = calcularAlerta(urgencia)
  const statusIngresso = calcularStatusIngresso(ingresso)

  return `--- CALENDÁRIO BTS ARIRANG TOUR ---
Cidade: ${cidade}
Dias restantes: ${dias} dias
Fator de Urgência: ${urgencia}
Aviso de Tempo: ${alertaTempo}
Status do Ingresso: ${statusIngresso}`
}

const resultadoFinal = montarCalendario(cidadeDesejada, diasParaShow, tipoIngresso)

console.log(resultadoFinal)