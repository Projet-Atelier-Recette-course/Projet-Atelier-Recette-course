// =================================
// DONNÉES DES RECETTES
// =================================

const recettesFavoris = {

    1: {
        nom: "Poulet citron & herbes rôties",
        image: "../../images/poulet-roti-au-citron-et-herbes-de-provence.jpg",
        temps: "25 min",
        difficulte: "Facile",
        prix: "2,80 €",
        categorie: "Riche en protéines"
    },

    2: {
        nom: "Bowl quinoa, avocat & pois chiches",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        temps: "20 min",
        difficulte: "Facile",
        prix: "2,60 €",
        categorie: "Équilibré"
    },

    3: {
        nom: "Pâtes crémeuses aux champignons",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
        temps: "25 min",
        difficulte: "Facile",
        prix: "2,40 €",
        categorie: "Léger"
    },

    4: {
        nom: "Saumon aux légumes et quinoa",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600",
        temps: "30 min",
        difficulte: "Moyen",
        prix: "3,20 €",
        categorie: "Riche en protéines"
    }

};


// =================================
// RÉCUPÉRER LES FAVORIS
// =================================

function recupererFavoris() {

    return JSON.parse(
        localStorage.getItem("myculinaFavoris")
    ) || [];

}


// =================================
// AJOUTER OU SUPPRIMER UN FAVORI
// =================================

function modifierFavori(id) {

    let favoris = recupererFavoris();

    id = Number(id);

    if (!recettesFavoris[id]) {

        return;

    }

    if (favoris.includes(id)) {

        // SUPPRIMER LE FAVORI

        favoris = favoris.filter(favori => favori !== id);

    } else {

        // AJOUTER LE FAVORI

        favoris.push(id);

    }


    // ENREGISTRER DANS LE LOCALSTORAGE

    localStorage.setItem(
        "myculinaFavoris",
        JSON.stringify(favoris)
    );

}


// =================================
// MODIFIER L'APPARENCE DU COEUR
// =================================

function actualiserCoeur(bouton, id) {

    const favoris = recupererFavoris();

    if (favoris.includes(Number(id))) {

        bouton.innerHTML = '<i class="bi bi-heart-fill"></i>';

        bouton.classList.add("selectionne", "text-danger");

        bouton.setAttribute("aria-label", "Retirer des favoris");

        bouton.setAttribute("aria-pressed", "true");

    } else {

        bouton.innerHTML = '<i class="bi bi-heart"></i>';

        bouton.classList.remove("selectionne", "text-danger");

        bouton.setAttribute("aria-label", "Ajouter aux favoris");

        bouton.setAttribute("aria-pressed", "false");

    }

}


// =================================
// FAVORIS DE LA PAGE RECETTE.HTML
// =================================

function initialiserFavorisRecettes() {

    const cartes = document.querySelectorAll(".recette-item");

    cartes.forEach(carte => {

        const bouton = carte.querySelector(".favori-btn");

        const lien = carte.querySelector(".btn-recette");

        if (bouton && lien) {

            // RÉCUPÉRER L'ID DE LA RECETTE

            const url = new URL(lien.href);

            const id = Number(url.searchParams.get("id"));

            if (!recettesFavoris[id]) {

                return;

            }


            // AFFICHER L'ÉTAT DU COEUR

            actualiserCoeur(bouton, id);


            // ÉVÉNEMENT AU CLIC

            bouton.addEventListener("click", function () {

                modifierFavori(id);

                actualiserCoeur(bouton, id);

            });

        }

    });

}


// =================================
// FAVORIS DE LA PAGE DETAILS.HTML
// =================================

function initialiserFavoriDetails() {

    const bouton = document.getElementById("boutonFavori");

    if (bouton) {

        // RÉCUPÉRER L'ID DEPUIS L'URL

        const parametres = new URLSearchParams(
            window.location.search
        );

        const id = Number(parametres.get("id"));

        if (!recettesFavoris[id]) {

            return;

        }


        // AFFICHER L'ÉTAT DU COEUR

        actualiserCoeur(bouton, id);


        // ÉVÉNEMENT AU CLIC

        bouton.addEventListener("click", function () {

            modifierFavori(id);

            actualiserCoeur(bouton, id);

        });

    }

}


// =================================
// AFFICHER LES CARTES DES FAVORIS
// =================================

function afficherFavoris() {

    const liste = document.getElementById("listeFavoris");

    const messageVide = document.getElementById("messageVide");

    const nombreFavoris = document.getElementById("nombreFavoris");


    // VÉRIFIER SI ON EST SUR FAVORIS.HTML

    if (!liste || !messageVide || !nombreFavoris) {

        return;

    }


    // RÉCUPÉRER LES FAVORIS

    const favoris = recupererFavoris().filter(
        id => recettesFavoris[id]
    );


    // VIDER LES ANCIENNES CARTES

    liste.innerHTML = "";


    // AFFICHER LE NOMBRE DE FAVORIS

    if (favoris.length <= 1) {

        nombreFavoris.textContent =
            favoris.length + " recette favorite";

    } else {

        nombreFavoris.textContent =
            favoris.length + " recettes favorites";

    }


    // SI AUCUNE RECETTE FAVORITE

    if (favoris.length === 0) {

        messageVide.classList.remove("d-none");

        return;

    } else {

        messageVide.classList.add("d-none");

    }


    // PARCOURIR LES FAVORIS

    favoris.forEach(id => {

        const recette = recettesFavoris[id];


        // CRÉER UNE COLONNE BOOTSTRAP

        const colonne = document.createElement("div");

        colonne.className = "col";


        // CRÉER UNE CARTE BOOTSTRAP

        colonne.innerHTML = `

            <div class="card recette-card h-100">

                <!-- IMAGE -->

                <div class="image-container">

                    <img src="${recette.image}"
                        class="card-img-top"
                        alt="${recette.nom}">


                    <!-- BOUTON FAVORI -->

                    <button type="button"
                        class="favori-btn selectionne"
                        aria-label="Retirer des favoris"
                        aria-pressed="true">

                        <i class="bi bi-heart-fill"></i>

                    </button>

                </div>


                <!-- CONTENU DE LA CARTE -->

                <div class="card-body">

                    <h5 class="card-title">

                        ${recette.nom}

                    </h5>


                    <p class="infos-recette">

                        <i class="bi bi-clock"></i>

                        ${recette.temps}

                        |

                        <i class="bi bi-person"></i>

                        ${recette.difficulte}

                    </p>


                    <p class="prix">

                        ${recette.prix}

                        <span>/ personne</span>

                    </p>


                    <p class="categorie">

                        <i class="bi bi-check-circle"></i>

                        ${recette.categorie}

                    </p>


                    <!-- LIEN VERS DETAILS.HTML -->

                    <a href="details.html?id=${id}"
                        class="btn btn-recette">

                        Voir la recette

                        <i class="bi bi-arrow-right"></i>

                    </a>

                </div>

            </div>

        `;


        // SUPPRIMER UNE RECETTE FAVORITE

        const bouton = colonne.querySelector(".favori-btn");

        bouton.addEventListener("click", function () {

            modifierFavori(id);

            afficherFavoris();

        });


        // AJOUTER LA CARTE DANS LA PAGE

        liste.appendChild(colonne);

    });

}


// =================================
// SYNCHRONISER LES COEURS
// =================================

function synchroniserFavoris() {

    const cartes = document.querySelectorAll(".recette-item");

    cartes.forEach(carte => {

        const bouton = carte.querySelector(".favori-btn");

        const lien = carte.querySelector(".btn-recette");

        if (bouton && lien) {

            const url = new URL(lien.href);

            const id = Number(url.searchParams.get("id"));

            actualiserCoeur(bouton, id);

        }

    });


    // SYNCHRONISER LA PAGE DETAILS

    const boutonDetails = document.getElementById("boutonFavori");

    if (boutonDetails) {

        const parametres = new URLSearchParams(
            window.location.search
        );

        const id = Number(parametres.get("id"));

        actualiserCoeur(boutonDetails, id);

    }


    // ACTUALISER LA PAGE FAVORIS

    afficherFavoris();

}


// =================================
// LANCEMENT DES FONCTIONS
// =================================

document.addEventListener("DOMContentLoaded", function () {

    initialiserFavorisRecettes();

    initialiserFavoriDetails();

    afficherFavoris();

});


// =================================
// ACTUALISATION LORS DU RETOUR
// SUR UNE PAGE
// =================================

window.addEventListener("pageshow", synchroniserFavoris);


// =================================
// SYNCHRONISATION ENTRE ONGLETS
// =================================

window.addEventListener("storage", function (event) {

    if (event.key === "myculinaFavoris" || event.key === null) {

        synchroniserFavoris();

    }

});