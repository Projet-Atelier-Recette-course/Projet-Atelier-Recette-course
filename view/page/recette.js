// =================================
// RÉCUPÉRER LES ÉLÉMENTS HTML
// =================================

const filtres = document.querySelectorAll(".filtre");

const cartes = document.querySelectorAll(".recette-item");

const aucunPlat = document.getElementById("aucunPlat");

const CLE_FAVORIS = "myculinaFavoris";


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
// GESTION DES FILTRES
// =================================

filtres.forEach(bouton => {

    bouton.addEventListener("click", function () {

        // RETIRER LA CLASSE ACTIF

        filtres.forEach(filtre => {

            filtre.classList.remove("actif");

        });


        // ACTIVER LE FILTRE CLIQUÉ

        bouton.classList.add("actif");


        // RÉCUPÉRER LE FILTRE

        const filtre = bouton.dataset.filtre;

        let nombreVisible = 0;


        // PARCOURIR LES RECETTES

        cartes.forEach(carte => {

            const prix = Number(carte.dataset.prix);

            const temps = Number(carte.dataset.temps);

            const proteines = carte.dataset.proteines;

            let afficher = false;


            // APPLIQUER LE FILTRE

            switch (filtre) {

                case "tous":

                    afficher = true;
                    break;


                case "moins3":

                    afficher = prix < 3;
                    break;


                case "3a5":

                    afficher = prix >= 3 && prix < 5;
                    break;


                case "5a8":

                    afficher = prix >= 5 && prix <= 8;
                    break;


                case "rapide":

                    afficher = temps < 30;
                    break;


                case "proteines":

                    afficher = proteines === "oui";
                    break;


                default:

                    afficher = true;

            }


            // AFFICHER OU MASQUER LA CARTE

            if (afficher) {

                carte.classList.remove("d-none");

                nombreVisible++;

            } else {

                carte.classList.add("d-none");

            }

        });


        // MESSAGE SI AUCUN PLAT

        if (aucunPlat) {

            if (nombreVisible === 0) {

                aucunPlat.classList.remove("d-none");

            } else {

                aucunPlat.classList.add("d-none");

            }

        }

    });

});


// =================================
// MODIFIER UN FAVORI
// =================================

function modifierFavori(id) {

    let favoris = recupererFavoris();

    id = Number(id);


    if (favoris.includes(id)) {

        favoris = favoris.filter(favori => favori !== id);

    } else {

        favoris.push(id);

    }


    // SAUVEGARDER

    localStorage.setItem(
        CLE_FAVORIS,
        JSON.stringify(favoris)
    );

}


// =================================
// ACTUALISER LE COEUR
// =================================

function actualiserCoeur(bouton, id) {

    const favoris = recupererFavoris();

    if (favoris.includes(Number(id))) {

        bouton.innerHTML = '<i class="bi bi-heart-fill"></i>';

        bouton.classList.add("selectionne", "text-danger");

        bouton.setAttribute("aria-pressed", "true");

        bouton.setAttribute(
            "aria-label",
            "Retirer des favoris"
        );

    } else {

        bouton.innerHTML = '<i class="bi bi-heart"></i>';

        bouton.classList.remove("selectionne", "text-danger");

        bouton.setAttribute("aria-pressed", "false");

        bouton.setAttribute(
            "aria-label",
            "Ajouter aux favoris"
        );

    }

}


// =================================
// INITIALISER LES BOUTONS FAVORIS
// =================================

cartes.forEach(carte => {

    const bouton = carte.querySelector(".favori-btn");

    const id = Number(carte.dataset.id);

    if (!bouton || !id) {

        return;

    }


    // AFFICHER L'ÉTAT DU COEUR

    actualiserCoeur(bouton, id);


    // ÉVÉNEMENT AU CLIC

    bouton.addEventListener("click", function (event) {

        event.preventDefault();

        modifierFavori(id);

        actualiserCoeur(bouton, id);

    });

});


// =================================
// SYNCHRONISER LES FAVORIS
// =================================

function synchroniserFavoris() {

    cartes.forEach(carte => {

        const bouton = carte.querySelector(".favori-btn");

        const id = Number(carte.dataset.id);

        if (bouton && id) {

            actualiserCoeur(bouton, id);

        }

    });

}


// =================================
// ACTUALISER AU RETOUR SUR LA PAGE
// =================================

window.addEventListener("pageshow", synchroniserFavoris);


// =================================
// SYNCHRONISER ENTRE LES ONGLETS
// =================================

window.addEventListener("storage", function (event) {

    if (event.key === CLE_FAVORIS || event.key === null) {

        synchroniserFavoris();

    }

});