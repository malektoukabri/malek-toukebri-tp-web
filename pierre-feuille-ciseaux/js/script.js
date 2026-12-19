/* Pierre, feuille, ciseaux.
   L'ordinateur tire un choix au hasard. Premier à 5 points gagne la partie.
   L'historique garde les 12 dernières manches de la session (pas de localStorage). */

const CHOIX = ["pierre", "feuille", "ciseaux"];
const OBJECTIF = 5;

const zoneChoix = document.getElementById("zone-choix");
const boutonsChoix = zoneChoix.querySelectorAll("button");
const scoreJoueurEl = document.getElementById("score-joueur");
const scoreOrdiEl = document.getElementById("score-ordinateur");
const detailManche = document.getElementById("detail-manche");
const messagePartie = document.getElementById("message-partie");
const boutonReset = document.getElementById("bouton-reinitialiser");
const listeHistorique = document.getElementById("historique");
const historiqueVide = document.getElementById("historique-vide");

let scoreJoueur = 0;
let scoreOrdinateur = 0;
let partieTerminee = false;
let historique = [];

function choixOrdinateur() {
  const index = Math.floor(Math.random() * CHOIX.length);
  return CHOIX[index];
}

function issueManche(joueur, ordinateur) {
  if (joueur === ordinateur) {
    return "egalite";
  }
  const joueurGagne =
    (joueur === "pierre" && ordinateur === "ciseaux") ||
    (joueur === "feuille" && ordinateur === "pierre") ||
    (joueur === "ciseaux" && ordinateur === "feuille");
  if (joueurGagne) {
    return "gagne";
  }
  return "perdu";
}

function phraseRegle(gagnant) {
  if (gagnant === "pierre") {
    return "la pierre casse les ciseaux";
  }
  if (gagnant === "feuille") {
    return "la feuille enveloppe la pierre";
  }
  return "les ciseaux coupent la feuille";
}

function texteManche(joueur, ordinateur, issue) {
  const base = "Vous : " + joueur + ". Ordinateur : " + ordinateur + ". ";
  if (issue === "egalite") {
    return base + "Égalité.";
  }
  if (issue === "gagne") {
    return base + "Gagné, " + phraseRegle(joueur) + ".";
  }
  return base + "Perdu, " + phraseRegle(ordinateur) + ".";
}

function animerResultat() {
  detailManche.classList.remove("anime");
  window.setTimeout(function () {
    detailManche.classList.add("anime");
  }, 20);
}

function afficherHistorique() {
  while (listeHistorique.firstChild) {
    listeHistorique.removeChild(listeHistorique.firstChild);
  }

  historique.forEach(function (ligne) {
    const item = document.createElement("li");
    item.textContent = ligne;
    listeHistorique.appendChild(item);
  });

  historiqueVide.hidden = historique.length > 0;
}

function majScores() {
  scoreJoueurEl.textContent = String(scoreJoueur);
  scoreOrdiEl.textContent = String(scoreOrdinateur);
}

function desactiverChoix(desactive) {
  boutonsChoix.forEach(function (bouton) {
    bouton.disabled = desactive;
    if (desactive) {
      bouton.classList.remove("choisi");
    }
  });
}

function jouer(choixJoueur) {
  if (partieTerminee) {
    return;
  }

  boutonsChoix.forEach(function (bouton) {
    bouton.classList.toggle("choisi", bouton.getAttribute("data-choix") === choixJoueur);
  });

  const ordinateur = choixOrdinateur();
  const issue = issueManche(choixJoueur, ordinateur);

  if (issue === "gagne") {
    scoreJoueur = scoreJoueur + 1;
  } else if (issue === "perdu") {
    scoreOrdinateur = scoreOrdinateur + 1;
  }

  majScores();
  detailManche.textContent = texteManche(choixJoueur, ordinateur, issue);
  animerResultat();

  historique.unshift(detailManche.textContent);
  if (historique.length > 12) {
    historique.pop();
  }
  afficherHistorique();

  if (scoreJoueur === OBJECTIF || scoreOrdinateur === OBJECTIF) {
    partieTerminee = true;
    desactiverChoix(true);
    messagePartie.classList.remove("gagne", "perdu");
    if (scoreJoueur === OBJECTIF) {
      messagePartie.textContent = "Vous gagnez la partie, 5 points.";
      messagePartie.classList.add("gagne");
    } else {
      messagePartie.textContent = "L'ordinateur gagne la partie, 5 points.";
      messagePartie.classList.add("perdu");
    }
  }
}

zoneChoix.addEventListener("click", function (event) {
  const bouton = event.target.closest("button");
  if (!bouton || !zoneChoix.contains(bouton)) {
    return;
  }
  jouer(bouton.getAttribute("data-choix"));
});

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdinateur = 0;
  partieTerminee = false;
  historique = [];
  majScores();
  desactiverChoix(false);
  detailManche.textContent = "Choisissez une main pour commencer.";
  detailManche.classList.remove("anime");
  messagePartie.textContent = "";
  messagePartie.classList.remove("gagne", "perdu");
  afficherHistorique();
}

boutonReset.addEventListener("click", reinitialiser);
afficherHistorique();
