// =================================
// DONNÉES DES RECETTES
// =================================

const recettesFavoris = {

    1: {

        nom: "Poulet citron & herbes rôties",
        image: "../images/poulet-roti-au-citron-et-herbes-de-provence.jpg",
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
// CLÉ LOCALSTORAGE
// =================================

const CLE_FAVORIS = "myculinaFavoris";


// =================================
// RÉCUPÉRER LES ÉLÉMENTS HTML
// =================================

const listeFavoris = document.getElementById("listeFavoris");

const messageVide = document.getElementById("messageVide");

const nombreFavoris = document.getElementById("nombreFavoris");


// =================================
// RÉCUPÉRER LES FAVORIS
// =================================

function recupererFavoris() {

    const nouveaux = JSON.parse(
        localStorage.getItem(CLE_FAVORIS)
    );

    const anciens = JSON.parse(
        localStorage.getItem("favoris")
    ) || [];

    const favoris = [...new Set(
        (nouveaux ?? anciens).map(Number)
    )];

    localStorage.setItem(
        CLE_FAVORIS,
        JSON.stringify(favoris)
    );

    return favoris;

}


// =================================
// SUPPRIMER UN FAVORI
// =================================

function supprimerFavori(id) {

    let favoris = recupererFavoris();

    id = Number(id);


    // RETIRER LA RECETTE

    favoris = favoris.filter(favori => favori !== id);


    // SAUVEGARDER

    localStorage.setItem(
        CLE_FAVORIS,
        JSON.stringify(favoris)
    );


    // ACTUALISER LA PAGE

    afficherFavoris();

}


// =================================
// AFFICHER LES FAVORIS
// =================================

function afficherFavoris() {

    // RÉCUPÉRER LES RECETTES FAVORITES

    const favoris = recupererFavoris().filter(

        id => Object.hasOwn(recettesFavoris, id)

    );


    // VIDER LES ANCIENNES CARTES

    listeFavoris.innerHTML = "";


    // =================================
    // AFFICHER LE NOMBRE DE FAVORIS
    // =================================

    if (favoris.length <= 1) {

        nombreFavoris.textContent =
            favoris.length + " recette favorite";

    } else {

        nombreFavoris.textContent =
            favoris.length + " recettes favorites";

    }


    // =================================
    // MESSAGE SI AUCUN FAVORI
    // =================================

    if (favoris.length === 0) {

        messageVide.classList.remove("d-none");

        return;

    } else {

        messageVide.classList.add("d-none");

    }


    // =================================
    // CRÉER LES CARTES
    // =================================

    favoris.forEach(id => {

        const recette = recettesFavoris[id];


        // CRÉER UNE COLONNE BOOTSTRAP

        const colonne = document.createElement("div");

        colonne.className = "col";


        // CRÉER LA CARTE

        colonne.innerHTML = `

            <div class="card recette-card h-100">

                <!-- IMAGE -->

                <div class="image-container">

                    <img
                        src="${recette.image}"
                        class="card-img-top"
                        alt="${recette.nom}">


                    <!-- BOUTON FAVORI -->

                    <button type="button"
                        class="favori-btn selectionne text-danger"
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


                    <!-- INFORMATIONS -->

                    <p class="infos-recette">

                        <i class="bi bi-clock"></i>

                        ${recette.temps}

                        |

                        <i class="bi bi-person"></i>

                        ${recette.difficulte}

                    </p>


                    <!-- PRIX -->

                    <p class="prix">

                        ${recette.prix}

                        <span>/ personne</span>

                    </p>


                    <!-- CATÉGORIE -->

                    <p class="categorie">

                        <i class="bi bi-check-circle"></i>

                        ${recette.categorie}

                    </p>


                    <!-- VOIR LA RECETTE -->

                    <a href="details.html?id=${id}"
                        class="btn btn-recette">

                        Voir la recette

                        <i class="bi bi-arrow-right"></i>

                    </a>

                </div>

            </div>

        `;


        // =================================
        // BOUTON SUPPRIMER FAVORI
        // =================================

        const bouton = colonne.querySelector(".favori-btn");

        bouton.addEventListener("click", function () {

            supprimerFavori(id);

        });


        // AJOUTER LA CARTE À LA PAGE

        listeFavoris.appendChild(colonne);

    });

}


// =================================
// AFFICHAGE AU CHARGEMENT
// =================================

afficherFavoris();


// =================================
// ACTUALISER AU RETOUR SUR LA PAGE
// =================================

window.addEventListener("pageshow", afficherFavoris);


// =================================
// SYNCHRONISER ENTRE LES ONGLETS
// =================================

window.addEventListener("storage", function (event) {

    if (event.key === CLE_FAVORIS || event.key === null) {

        afficherFavoris();

    }

});