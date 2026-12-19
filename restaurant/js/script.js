/* Restaurant.
   - Ouvre et ferme le menu sur mobile (aria-expanded).
   - Vérifie le formulaire : nom, date non passée, nombre de personnes. */

const boutonMenu = document.getElementById("bouton-menu");
const navigation = document.getElementById("navigation");
const texteMenu = document.getElementById("texte-menu");
const formulaire = document.getElementById("formulaire-reservation");
const champNom = document.getElementById("nom");
const champDate = document.getElementById("date");
const champPersonnes = document.getElementById("personnes");
const messageFormulaire = document.getElementById("message-formulaire");

function definirMenu(ouvert) {
  boutonMenu.setAttribute("aria-expanded", ouvert ? "true" : "false");
  navigation.classList.toggle("ouvert", ouvert);
  texteMenu.textContent = ouvert ? "Fermer le menu" : "Ouvrir le menu";
}

boutonMenu.addEventListener("click", function () {
  const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
  definirMenu(!ouvert);
});

navigation.querySelectorAll("a").forEach(function (lien) {
  lien.addEventListener("click", function () {
    definirMenu(false);
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    definirMenu(false);
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth > 700) {
    definirMenu(false);
  }
});

/* YYYY-MM-DD en heure locale. On compare les textes : "2026-12-19" < "2026-12-20". */
function dateDuJour() {
  const maintenant = new Date();
  const mois = String(maintenant.getMonth() + 1).padStart(2, "0");
  const jour = String(maintenant.getDate()).padStart(2, "0");
  return maintenant.getFullYear() + "-" + mois + "-" + jour;
}

function formaterDate(iso) {
  const parties = iso.split("-");
  return parties[2] + "/" + parties[1] + "/" + parties[0];
}

champDate.min = dateDuJour();

function afficherMessage(texte, type) {
  messageFormulaire.textContent = texte;
  messageFormulaire.classList.remove("erreur", "succes");
  messageFormulaire.classList.add(type);
}

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = champNom.value.trim();
  const date = champDate.value;
  const textePersonnes = champPersonnes.value.trim();
  const personnes = Number(textePersonnes);

  if (nom.length < 2) {
    afficherMessage("Indiquez un nom d'au moins 2 caractères.", "erreur");
    champNom.focus();
    return;
  }

  if (date === "") {
    afficherMessage("Choisissez une date.", "erreur");
    champDate.focus();
    return;
  }

  if (date < dateDuJour()) {
    afficherMessage("La date ne peut pas être dans le passé.", "erreur");
    champDate.focus();
    return;
  }

  if (!/^\d+$/.test(textePersonnes) || personnes < 1 || personnes > 12) {
    afficherMessage("Le nombre de personnes doit être un entier entre 1 et 12.", "erreur");
    champPersonnes.focus();
    return;
  }

  const motPersonnes = personnes === 1 ? "personne" : "personnes";
  afficherMessage(
    "Table demandée pour " + nom + " le " + formaterDate(date) + ", " + personnes + " " + motPersonnes + ". Rien n'est envoyé à un serveur.",
    "succes"
  );
  formulaire.reset();
  champPersonnes.value = "2";
  champDate.min = dateDuJour();
});
