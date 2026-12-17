function ouvrirConnexion() {
  document.getElementById("formConnexion").style.display = "block";
  document.getElementById("formInscription").style.display = "none";
  document.getElementById("btnOngletConnexion").classList.add("actif");
  document.getElementById("btnOngletInscription").classList.remove("actif");
  document.getElementById("messageAccueil").textContent = "";
}

function ouvrirInscription() {
  document.getElementById("formInscription").style.display = "block";
  document.getElementById("formConnexion").style.display = "none";
  document.getElementById("btnOngletInscription").classList.add("actif");
  document.getElementById("btnOngletConnexion").classList.remove("actif");
  document.getElementById("messageAccueil").textContent = "";
}

function afficherEtatConnecte(nom) {
  document.getElementById("nomConnecte").textContent = nom;
  document.getElementById("blocFormulaires").style.display = "none";
  document.getElementById("blocConnecte").style.display = "block";
}

function seConnecter(event) {
  event.preventDefault();
  const email = document.getElementById("emailConnexion").value.trim();
  const nom = email.split("@")[0];

  localStorage.setItem("utilisateurMyCulina", nom);
  window.location.href = "recette.html";
}

function sinscrire(event) {
  event.preventDefault();
  const nom = document.getElementById("nomInscription").value.trim();

  localStorage.setItem("utilisateurMyCulina", nom);
  window.location.href = "recette.html";
}

function deconnexion() {
  localStorage.removeItem("utilisateurMyCulina");
  document.getElementById("blocConnecte").style.display = "none";
  document.getElementById("blocFormulaires").style.display = "block";
  document.getElementById("messageAccueil").textContent = "Tu es déconnecté(e).";
}

// Vérifie si un utilisateur est déjà connecté
const utilisateurSauvegarde = localStorage.getItem("utilisateurMyCulina");
if (utilisateurSauvegarde) {
  afficherEtatConnecte(utilisateurSauvegarde);
}s