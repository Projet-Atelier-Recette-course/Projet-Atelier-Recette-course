let mesRecettes = JSON.parse(localStorage.getItem("mesRecettesMyCulina")) || [];

function afficherRecettes() {
  const zone = document.getElementById("listeMesRecettes");
  zone.innerHTML = "";

  if (mesRecettes.length === 0) {
    zone.innerHTML = "<p>Aucune recette ajoutée pour le moment.</p>";
    return;
  }

  for (let i = 0; i < mesRecettes.length; i++) {
    zone.innerHTML += `
      <div class="carte-recette-perso">
        <div class="entete-recette">
          <h3>${mesRecettes[i].nom}</h3>
          <span class="badge-temps">${mesRecettes[i].temps}</span>
        </div>
        <p class="etapes-texte">${mesRecettes[i].etapes}</p>
        <button type="button" class="btn-suppr" onclick="supprimerRecette(${i})">Supprimer</button>
      </div>
    `;
  }
}

function ajouterRecette() {
  const nom = document.getElementById("nomRecette").value.trim();
  const temps = document.getElementById("tempsRecette").value.trim() || "20 min";
  const etapes = document.getElementById("etapesRecette").value.trim();

  if (nom === "" || etapes === "") {
    document.getElementById("msgRecette").textContent = "Remplis au moins le nom et les étapes.";
    return;
  }

  mesRecettes.push({
    nom: nom,
    temps: temps,
    etapes: etapes
  });

  localStorage.setItem("mesRecettesMyCulina", JSON.stringify(mesRecettes));

  document.getElementById("nomRecette").value = "";
  document.getElementById("tempsRecette").value = "";
  document.getElementById("etapesRecette").value = "";
  document.getElementById("msgRecette").textContent = "Recette ajoutée !";

  afficherRecettes();
}

function supprimerRecette(index) {
  mesRecettes.splice(index, 1);
  localStorage.setItem("mesRecettesMyCulina", JSON.stringify(mesRecettes));
  afficherRecettes();
}

afficherRecettes();