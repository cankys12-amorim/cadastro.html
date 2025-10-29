document.getElementById("btnCadastrar")?.addEventListener("click", cadastrarAgente);

function cadastrarAgente() {
  const nome = document.getElementById("nome").value;
  const classe = document.getElementById("classe").value;
  const nivel = document.getElementById("nivel").value;

  if (!nome || !classe) {
    alert("Preencha todos os campos!");
    return;
  }

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `
    <h3>Agente Cadastrado!</h3>
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Classe:</strong> ${classe}</p>
    <p><strong>Nível Paranormal:</strong> ${nivel}</p>
  `;

  if (classe === "Ocultista") {
    document.body.style.backgroundColor = "#3b0764";
  } else if (classe === "Combatente") {
    document.body.style.backgroundColor = "#4c0519";
  } else {
    document.body.style.backgroundColor = "#16074aff";
  }
}
