const container = document.getElementById("digimon-container");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close-btn");

// Campos do modal
const digimonName = document.getElementById("digimon-name");
const digimonImg = document.getElementById("digimon-img");
const digimonLevel = document.getElementById("digimon-level");

let allDigimons = [];

// Carrega Digimons do JSON local
async function carregarDigimons() {
  try {
    const res = await fetch("digimons.json");
    allDigimons = await res.json();

    renderizarDigimons(allDigimons.slice(0, 100)); // mostra só os 100 primeiros no início
  } catch (error) {
    console.error("Erro ao carregar Digimons:", error);
  }
}

function renderizarDigimons(lista) {
  container.innerHTML = ""; // limpa o container
  lista.forEach(digimon => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${digimon.img}" alt="${digimon.name}">
      <h3>${digimon.name}</h3>
      <p>${digimon.level}</p>
    `;
    card.addEventListener("click", () => mostrarModal(digimon));
    container.appendChild(card);
  });
}

function mostrarModal(digimon) {
  digimonName.textContent = digimon.name;
  digimonImg.src = digimon.img;
  digimonLevel.textContent = digimon.level;
  modal.classList.remove("hidden");
}

closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.add("hidden");
});

carregarDigimons();
