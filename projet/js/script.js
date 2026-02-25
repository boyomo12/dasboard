const zoneRecherche = document.getElementById("searchInput");
const butAfficheTous = document.querySelector(".but1");
const nomCroissant = document.querySelector(".but2");
const categorieBtn = document.querySelector(".but3");
const ratingBtn = document.querySelector(".but4");
const prixBtn = document.querySelector(".but5");
const prixM = document.querySelector(".prixM");
const ul = document.querySelector(".produit");

let produits = [];

function reload() {
    fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => {
            produits = data.products;
            affichageProduits([...produits]);
        })
        .catch(err => console.error("Erreur :", err));
}

function affichageProduits(liste) {
    ul.innerHTML = "";

    if (liste.length === 0) {
        const li = document.createElement("li");
        li.innerText = "Aucun produit trouvé...";
        ul.appendChild(li);
        prixM.innerText = "Prix Moyen : 0.00 $";
        return;
    }

    liste.forEach(element => {
        const li = document.createElement("li");
        li.innerText = `${element.id} : ${element.title} — ${element.category} — ${element.price} $ — ⭐ ${element.rating}`;
        if (element.rating > 4) li.classList.add("ratingSup");
        ul.appendChild(li);
    });

    calculPrixMoyen(liste);
}

function calculPrixMoyen(liste) {
    const pm = (liste.reduce((sum, el) => sum + el.price, 0) / liste.length).toFixed(2);
    prixM.innerText = `Prix Moyen : ${pm} $`;
}

zoneRecherche.addEventListener("input", () => {
    const valeur = zoneRecherche.value.trim().toLowerCase();
    if (valeur === "") {
        affichageProduits([...produits]);
        return;
    }
    const newListe = produits.filter(p => p.title.toLowerCase().includes(valeur));
    affichageProduits(newListe);
});

butAfficheTous.addEventListener("click", () => {
    affichageProduits([...produits]);
});

nomCroissant.addEventListener("click", () => {
    const newListe = [...produits].sort((a, b) => a.title.localeCompare(b.title));
    affichageProduits(newListe);
});

categorieBtn.addEventListener("click", () => {
    const newListe = [...produits].sort((a, b) => a.category.localeCompare(b.category));
    affichageProduits(newListe);
});

ratingBtn.addEventListener("click", () => {
    const newListe = produits.filter(p => p.rating > 4);
    affichageProduits(newListe);
});

prixBtn.addEventListener("click", () => {
    const newListe = [...produits].sort((a, b) => a.price - b.price);
    affichageProduits(newListe);
});

reload();
