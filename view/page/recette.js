
// =============================
// RÉCUPÉRER LES FAVORIS
// =============================

let favoris = JSON.parse(localStorage.getItem("favoris")) || [];

favoris = favoris.map(String);

const boutonsFavoris = document.querySelectorAll(".favori-btn");


// =============================
// GESTION DES FAVORIS
// =============================

boutonsFavoris.forEach(bouton => {

    const carte = bouton.closest(".recette-item");

    const id = carte.dataset.id;


    // AFFICHER LE FAVORI

    function afficherFavori() {

        if (favoris.includes(id)) {

            bouton.classList.add("selectionne");

            bouton.innerHTML = '<i class="bi bi-heart-fill"></i>';

            bouton.setAttribute("aria-pressed", "true");

            bouton.setAttribute("aria-label", "Retirer des favoris");

        } else {

            bouton.classList.remove("selectionne");

            bouton.innerHTML = '<i class="bi bi-heart"></i>';

            bouton.setAttribute("aria-pressed", "false");

            bouton.setAttribute("aria-label", "Ajouter aux favoris");

        }

    }


    // CLIQUER SUR LE CŒUR

    bouton.addEventListener("click", function () {

        favoris = JSON.parse(localStorage.getItem("favoris")) || [];

        favoris = favoris.map(String);

        if (favoris.includes(id)) {

            favoris = favoris.filter(favori => favori !== id);

        } else {

            favoris.push(id);

        }


        // SAUVEGARDER

        localStorage.setItem("favoris", JSON.stringify(favoris));

        afficherFavori();

    });

    afficherFavori();

});


// =============================
// MÉMORISER LE DERNIER PLAT
// =============================

const boutonsRecettes = document.querySelectorAll(".btn-recette");

boutonsRecettes.forEach(bouton => {

    bouton.addEventListener("click", function () {

        const carte = bouton.closest(".recette-item");

        const id = carte.dataset.id;

        localStorage.setItem("derniereRecette", id);

    });

});


// =============================
// FILTRES
// =============================

const filtres = document.querySelectorAll(".filtre");

const recettesAffichees = document.querySelectorAll(".recette-item");

const aucunPlat = document.getElementById("aucunPlat");


filtres.forEach(filtre => {

    filtre.addEventListener("click", function () {

        filtres.forEach(bouton => {

            bouton.classList.remove("actif");

        });

        this.classList.add("actif");

        const type = this.dataset.filtre;

        let nombrePlats = 0;


        recettesAffichees.forEach(recette => {

            const prix = Number(recette.dataset.prix);

            const temps = Number(recette.dataset.temps);

            const proteines = recette.dataset.proteines;

            let afficher = true;


            if (type === "moins3") {

                afficher = prix < 3;

            }

            if (type === "3a5") {

                afficher = prix >= 3 && prix <= 5;

            }

            if (type === "5a8") {

                afficher = prix >= 5 && prix <= 8;

            }

            if (type === "rapide") {

                afficher = temps < 30;

            }

            if (type === "proteines") {

                afficher = proteines === "oui";

            }


            // AFFICHER OU MASQUER LE PLAT

            recette.style.display = afficher ? "" : "none";


            if (afficher) {

                nombrePlats++;

            }

        });


        // MESSAGE SI AUCUN PLAT

        if (nombrePlats === 0) {

            aucunPlat.classList.remove("d-none");

        } else {

            aucunPlat.classList.add("d-none");

        }

    });

});
