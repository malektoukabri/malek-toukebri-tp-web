/* Convertisseur.
   Longueur et masse : on passe par une unité de base (mètre ou kilogramme).
   Température : formules à part, car ce n'est pas une simple multiplication.
   Les taux sont dans l'objet CATEGORIES, pas saisis en dur dans le calcul. */

const CATEGORIES = {
  longueur: {
    unites: [
      { code: "mm", nom: "Millimètre (mm)", facteur: 0.001 },
      { code: "cm", nom: "Centimètre (cm)", facteur: 0.01 },
      { code: "m", nom: "Mètre (m)", facteur: 1 },
      { code: "km", nom: "Kilomètre (km)", facteur: 1000 }
    ]
  },
  masse: {
    unites: [
      { code: "g", nom: "Gramme (g)", facteur: 0.001 },
      { code: "kg", nom: "Kilogramme (kg)", facteur: 1 },
      { code: "t", nom: "Tonne (t)", facteur: 1000 }
    ]
  },
  temperature: {
    unites: [
      { code: "C", nom: "Celsius (°C)" },
      { code: "F", nom: "Fahrenheit (°F)" },
      { code: "K", nom: "Kelvin (K)" }
    ]
  }
};

const formulaire = document.getElementById("formulaire-conversion");
const champValeur = document.getElementById("valeur");
const selectDepart = document.getElementById("unite-depart");
const selectArrivee = document.getElementById("unite-arrivee");
const boutonInverser = document.getElementById("bouton-inverser");
const messageErreur = document.getElementById("message-erreur");
const zoneResultat = document.getElementById("resultat");
const radios = document.querySelectorAll('input[name="categorie"]');

function categorieChoisie() {
  const cochee = document.querySelector('input[name="categorie"]:checked');
  return cochee.value;
}

function listeUnites() {
  return CATEGORIES[categorieChoisie()].unites;
}

function trouverUnite(code) {
  const unites = listeUnites();
  for (let i = 0; i < unites.length; i = i + 1) {
    if (unites[i].code === code) {
      return unites[i];
    }
  }
  return null;
}

function remplirSelect(select, codeVoulu) {
  while (select.firstChild) {
    select.removeChild(select.firstChild);
  }

  listeUnites().forEach(function (unite) {
    const option = document.createElement("option");
    option.value = unite.code;
    option.textContent = unite.nom;
    select.appendChild(option);
  });

  if (codeVoulu) {
    select.value = codeVoulu;
  }
}

function preparerUnites() {
  const unites = listeUnites();
  remplirSelect(selectDepart, unites[0].code);
  remplirSelect(selectArrivee, unites[1].code);
}

function versCelsius(valeur, code) {
  if (code === "C") {
    return valeur;
  }
  if (code === "F") {
    return (valeur - 32) * 5 / 9;
  }
  return valeur - 273.15;
}

function depuisCelsius(valeur, code) {
  if (code === "C") {
    return valeur;
  }
  if (code === "F") {
    return valeur * 9 / 5 + 32;
  }
  return valeur + 273.15;
}

function formater(nombre) {
  return nombre.toLocaleString("fr-FR", { maximumFractionDigits: 6 });
}

function convertir() {
  const texte = champValeur.value.trim().replace(",", ".");

  if (texte === "") {
    messageErreur.textContent = "";
    zoneResultat.textContent = "Saisissez une valeur.";
    return;
  }

  const valeur = Number(texte);
  if (!Number.isFinite(valeur)) {
    messageErreur.textContent = "Entrez un nombre. Exemple : 12 ou 12,5.";
    zoneResultat.textContent = "Résultat indisponible.";
    return;
  }

  const depart = trouverUnite(selectDepart.value);
  const arrivee = trouverUnite(selectArrivee.value);
  let resultat;

  if (categorieChoisie() === "temperature") {
    const celsius = versCelsius(valeur, depart.code);
    if (celsius < -273.15) {
      messageErreur.textContent = "Cette température est sous le zéro absolu.";
      zoneResultat.textContent = "Résultat indisponible.";
      return;
    }
    resultat = depuisCelsius(celsius, arrivee.code);
  } else {
    const enBase = valeur * depart.facteur;
    resultat = enBase / arrivee.facteur;
  }

  messageErreur.textContent = "";
  zoneResultat.textContent = formater(valeur) + " " + depart.nom + " = " + formater(resultat) + " " + arrivee.nom;
}

radios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    preparerUnites();
    convertir();
  });
});

champValeur.addEventListener("input", convertir);
selectDepart.addEventListener("change", convertir);
selectArrivee.addEventListener("change", convertir);

boutonInverser.addEventListener("click", function () {
  const codeDepart = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = codeDepart;
  convertir();
});

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  convertir();
});

preparerUnites();
convertir();
