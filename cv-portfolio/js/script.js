/* CV portfolio.
   1. Mode sombre / clair, mémorisé dans le navigateur.
   2. Bouton pour revenir en haut de la page.
   3. Animation des barres de compétences.
   Le formulaire est vérifié avant d'afficher le message de succès.
   Le script est en bas du HTML : les éléments existent déjà. */

const boutonTheme = document.getElementById("bouton-theme");
const boutonHaut = document.getElementById("bouton-haut");
const formulaire = document.getElementById("formulaire-contact");
const champNom = document.getElementById("nom");
const champEmail = document.getElementById("email");
const champMessage = document.getElementById("message");
const messageFormulaire = document.getElementById("message-formulaire");

const CLE_THEME = "theme-cv-malek";

function appliquerTheme(sombre) {
  document.documentElement.classList.toggle("sombre", sombre);
  boutonTheme.setAttribute("aria-pressed", sombre ? "true" : "false");
  boutonTheme.textContent = sombre ? "Mode clair" : "Mode sombre";
}

appliquerTheme(localStorage.getItem(CLE_THEME) === "sombre");

boutonTheme.addEventListener("click", function () {
  var sombre = !document.documentElement.classList.contains("sombre");
  appliquerTheme(sombre);
  localStorage.setItem(CLE_THEME, sombre ? "sombre" : "clair");
});

function mettreAJourBoutonHaut() {
  /* hidden retire le bouton de l'écran et du clavier tant qu'on est en haut. */
  boutonHaut.hidden = window.scrollY <= 300;
}

mettreAJourBoutonHaut();
window.addEventListener("scroll", mettreAJourBoutonHaut);

boutonHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function animerCompetences() {
  const barres = document.querySelectorAll(".remplissage");

  /* Court délai : le navigateur peint d'abord la largeur 0, puis la classe élargit la barre. */
  window.setTimeout(function () {
    barres.forEach(function (barre) {
      const niveau = barre.getAttribute("data-niveau");
      barre.classList.add("niveau-" + niveau);
    });
  }, 80);
}

animerCompetences();

function emailValide(email) {
  /* Un texte, un @, puis un point dans la partie droite. */
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function afficherMessage(texte, type) {
  messageFormulaire.textContent = texte;
  messageFormulaire.classList.remove("erreur", "succes");
  if (type) {
    messageFormulaire.classList.add(type);
  }
}

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = champNom.value.trim();
  const email = champEmail.value.trim();
  const message = champMessage.value.trim();

  if (nom.length < 2) {
    afficherMessage("Le nom doit contenir au moins 2 caractères.", "erreur");
    champNom.focus();
    return;
  }

  if (!emailValide(email)) {
    afficherMessage("Indiquez une adresse e-mail valide.", "erreur");
    champEmail.focus();
    return;
  }

  if (message.length < 10) {
    afficherMessage("Le message doit contenir au moins 10 caractères.", "erreur");
    champMessage.focus();
    return;
  }

  formulaire.reset();
  afficherMessage(
    "Message prêt pour " + nom + ". Démonstration : rien n'est envoyé à un serveur.",
    "succes"
  );
});
