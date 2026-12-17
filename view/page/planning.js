const joursSemaine = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
let planningSauvegarde = JSON.parse(localStorage.getItem("planningMyCulina")) || {};
let verresBus = Number(localStorage.getItem("verresEauMyCulina")) || 0;
let tachesListe = JSON.parse(localStorage.getItem("tachesMyCulina")) || [
  { texte: "20 min de marche / sport", faite: false }
];

function afficherJours() {
  const grille = document.getElementById("grilleJours");
  grille.innerHTML = "";

  for (let i = 0; i < joursSemaine.length; i++) {
    const jour = joursSemaine[i];
    const donnees = planningSauvegarde[jour] || { repas: "", prix: "", healthy: false };
    const coche = donnees.healthy ? "checked" : "";

    grille.innerHTML += `
      <div class="carte-jour">
        <h3>${jour}</h3>
        <label>Repas</label>
        <input type="text" id="repas-${i}" value="${donnees.repas}" placeholder="Ex : Riz poulet">

        <label>Budget (€)</label>
        <input type="number" id="prix-${i}" value="${donnees.prix}" step="0.5" min="0" placeholder="0" onchange="calculerBudgetEtHealthy()">

        <label class="ligne-check">
          <input type="checkbox" id="healthy-${i}" ${coche} onchange="calculerBudgetEtHealthy()">
          <span>Repas healthy</span>
        </label>
      </div>
    `;
  }
}

function calculerBudgetEtHealthy() {
  let totalSemaine = 0;
  let nbHealthy = 0;

  for (let i = 0; i < joursSemaine.length; i++) {
    const prix = Number(document.getElementById("prix-" + i).value) || 0;
    const estHealthy = document.getElementById("healthy-" + i).checked;

    totalSemaine = totalSemaine + prix;
    if (estHealthy) {
      nbHealthy = nbHealthy + 1;
    }
  }

  const totalMois = totalSemaine * 4;
  const pourcentage = Math.round((nbHealthy / joursSemaine.length) * 100);

  document.getElementById("budgetSemaine").textContent = totalSemaine.toFixed(2) + " €";
  document.getElementById("budgetMois").textContent = totalMois.toFixed(2) + " €";
  document.getElementById("scoreHealthy").textContent = pourcentage + "%";

  const cercle = document.getElementById("cercleHealthy");
  cercle.style.background = "conic-gradient(#328957 " + pourcentage + "%, #c8e2d3 " + pourcentage + "%)";

  if (pourcentage >= 70) {
    document.getElementById("messageHealthy").textContent = "Bravo, très bon équilibre !";
  } else if (pourcentage >= 40) {
    document.getElementById("messageHealthy").textContent = "C'est bien parti !";
  } else {
    document.getElementById("messageHealthy").textContent = "Coche tes repas healthy sur la semaine.";
  }
}

function enregistrerPlanning() {
  const nouveauPlanning = {};

  for (let i = 0; i < joursSemaine.length; i++) {
    const jour = joursSemaine[i];
    nouveauPlanning[jour] = {
      repas: document.getElementById("repas-" + i).value,
      prix: document.getElementById("prix-" + i).value,
      healthy: document.getElementById("healthy-" + i).checked
    };
  }

  planningSauvegarde = nouveauPlanning;
  localStorage.setItem("planningMyCulina", JSON.stringify(planningSauvegarde));
  calculerBudgetEtHealthy();
  document.getElementById("msgPlanning").textContent = "Planning enregistré !";
}

function calculerObjectifEau() {
  const poids = Number(document.getElementById("poidsUtilisateur").value) || 60;
  localStorage.setItem("poidsMyCulina", poids);

  const litres = (poids * 0.033).toFixed(1);
  const verres = Math.round((litres * 1000) / 250);

  document.getElementById("litresConseilles").textContent = litres + " L";
  document.getElementById("verresConseilles").textContent = verres;
}

function ajouterVerre() {
  verresBus = verresBus + 1;
  localStorage.setItem("verresEauMyCulina", verresBus);
  document.getElementById("verresBus").textContent = verresBus;
}

function reinitialiserVerres() {
  verresBus = 0;
  localStorage.setItem("verresEauMyCulina", 0);
  document.getElementById("verresBus").textContent = 0;
}

function afficherTaches() {
  const ul = document.getElementById("listeTaches");
  ul.innerHTML = "";

  for (let i = 0; i < tachesListe.length; i++) {
    const coche = tachesListe[i].faite ? "checked" : "";
    ul.innerHTML += `
      <li>
        <input type="checkbox" ${coche} onchange="cocherTache(${i})">
        <span>${tachesListe[i].texte}</span>
      </li>
    `;
  }
}

function ajouterTache() {
  const input = document.getElementById("champTache");
  const texte = input.value.trim();

  if (texte === "") {
    return;
  }

  tachesListe.push({ texte: texte, faite: false });
  localStorage.setItem("tachesMyCulina", JSON.stringify(tachesListe));
  input.value = "";
  afficherTaches();
}

function cocherTache(index) {
  tachesListe[index].faite = !tachesListe[index].faite;
  localStorage.setItem("tachesMyCulina", JSON.stringify(tachesListe));
}

const poidsSauvegarde = localStorage.getItem("poidsMyCulina");
if (poidsSauvegarde) {
  document.getElementById("poidsUtilisateur").value = poidsSauvegarde;
}
document.getElementById("verresBus").textContent = verresBus;

afficherJours();
calculerBudgetEtHealthy();
calculerObjectifEau();
afficherTaches();