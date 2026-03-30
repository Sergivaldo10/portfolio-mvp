const projetos = [
  { nome: "Projeto 1", descricao: "Meu primeiro projeto" },
  { nome: "Projeto 2", descricao: "Meu segundo projeto" }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("card");

  div.innerHTML = `
    <h3>${p.nome}</h3>
    <p>${p.descricao}</p>
  `;

  lista.appendChild(div);
});