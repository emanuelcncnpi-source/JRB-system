const tabs = [
  "Início",
  "Orçamentos",
  "Cadastro de Insumos",
  "Cadastro de Produtos",
  "Cadastro de Clientes",
  "Controle de Pedidos de Vidro",
  "Cronograma",
];

const ul = document.getElementById("tabs");
const titulo = document.getElementById("titulo");
const card = document.querySelector(".card");

tabs.forEach((tab, index) => {
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.textContent = tab;
  if (index === 0) btn.classList.add("active");
  btn.onclick = () => {
    document.querySelectorAll("#tabs button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    titulo.textContent = tab;
    card.innerHTML = `<p>Conteúdo da aba "${tab}" será exibido aqui.</p>`;
  };
  li.appendChild(btn);
  ul.appendChild(li);
});
