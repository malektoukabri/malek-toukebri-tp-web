/* To-do list.
   Tableau "taches" = source unique. On le réaffiche après chaque changement
   et on le copie dans localStorage pour le retrouver au rechargement. */

const CLE = "taches-malek-toukebri";

const formulaire = document.getElementById("formulaire-tache");
const champTache = document.getElementById("champ-tache");
const messageErreur = document.getElementById("message-erreur");
const compteur = document.getElementById("compteur");
const liste = document.getElementById("liste-taches");
const listeVide = document.getElementById("liste-vide");
const boutonsFiltre = document.querySelectorAll(".filtres button");

let taches = chargerTaches();
let filtre = "toutes";
let idEnModification = null;

function chargerTaches() {
  const texte = localStorage.getItem(CLE);
  if (!texte) {
    return [];
  }
  try {
    const donnees = JSON.parse(texte);
    if (!Array.isArray(donnees)) {
      return [];
    }
    return donnees.filter(function (tache) {
      return tache && typeof tache.id === "number" && typeof tache.texte === "string" && typeof tache.terminee === "boolean";
    });
  } catch (erreurIgnoree) {
    return [];
  }
}

function sauverTaches() {
  localStorage.setItem(CLE, JSON.stringify(taches));
}

function viderListe() {
  while (liste.firstChild) {
    liste.removeChild(liste.firstChild);
  }
}

function tachesVisibles() {
  return taches.filter(function (tache) {
    if (filtre === "actives") {
      return !tache.terminee;
    }
    if (filtre === "terminees") {
      return tache.terminee;
    }
    return true;
  });
}

function mettreAJourCompteur() {
  let restantes = 0;
  taches.forEach(function (tache) {
    if (!tache.terminee) {
      restantes = restantes + 1;
    }
  });

  if (restantes === 0) {
    compteur.textContent = "Aucune tâche restante.";
  } else if (restantes === 1) {
    compteur.textContent = "1 tâche restante.";
  } else {
    compteur.textContent = restantes + " tâches restantes.";
  }
}

function enregistrerModification(tache, texte) {
  const propre = texte.trim();
  if (propre === "") {
    messageErreur.textContent = "La tâche modifiée ne peut pas être vide.";
    return;
  }
  tache.texte = propre;
  idEnModification = null;
  messageErreur.textContent = "";
  sauverTaches();
  afficherTaches();
}

function creerElementTache(tache) {
  const li = document.createElement("li");
  if (tache.terminee) {
    li.classList.add("terminee");
  }

  const caseACocher = document.createElement("input");
  caseACocher.type = "checkbox";
  caseACocher.id = "tache-" + tache.id;
  caseACocher.checked = tache.terminee;
  caseACocher.addEventListener("change", function () {
    tache.terminee = caseACocher.checked;
    sauverTaches();
    afficherTaches();
  });

  li.appendChild(caseACocher);

  if (idEnModification === tache.id) {
    const labelChamp = document.createElement("label");
    labelChamp.htmlFor = "champ-modification";
    labelChamp.className = "texte-cache";
    labelChamp.textContent = "Modifier la tâche";

    const champ = document.createElement("input");
    champ.type = "text";
    champ.id = "champ-modification";
    champ.value = tache.texte;
    champ.maxLength = 120;
    champ.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        enregistrerModification(tache, champ.value);
      }
    });

    const boutonOk = document.createElement("button");
    boutonOk.type = "button";
    boutonOk.className = "enregistrer";
    boutonOk.textContent = "Enregistrer";
    boutonOk.addEventListener("click", function () {
      enregistrerModification(tache, champ.value);
    });

    li.appendChild(labelChamp);
    li.appendChild(champ);
    li.appendChild(boutonOk);
    return li;
  }

  const label = document.createElement("label");
  label.htmlFor = caseACocher.id;
  label.textContent = tache.texte;

  const actions = document.createElement("div");
  actions.className = "actions";

  const boutonModifier = document.createElement("button");
  boutonModifier.type = "button";
  boutonModifier.textContent = "Modifier";
  boutonModifier.addEventListener("click", function () {
    idEnModification = tache.id;
    messageErreur.textContent = "";
    afficherTaches();
    const champ = document.getElementById("champ-modification");
    if (champ) {
      champ.focus();
    }
  });

  const boutonSupprimer = document.createElement("button");
  boutonSupprimer.type = "button";
  boutonSupprimer.textContent = "Supprimer";
  boutonSupprimer.addEventListener("click", function () {
    taches = taches.filter(function (element) {
      return element.id !== tache.id;
    });
    if (idEnModification === tache.id) {
      idEnModification = null;
    }
    sauverTaches();
    afficherTaches();
  });

  actions.appendChild(boutonModifier);
  actions.appendChild(boutonSupprimer);
  li.appendChild(label);
  li.appendChild(actions);
  return li;
}

function afficherTaches() {
  viderListe();
  const visibles = tachesVisibles();

  visibles.forEach(function (tache) {
    liste.appendChild(creerElementTache(tache));
  });

  listeVide.hidden = visibles.length > 0;
  mettreAJourCompteur();
}

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  const texte = champTache.value.trim();

  if (texte === "") {
    messageErreur.textContent = "Écrivez une tâche avant de l'ajouter.";
    champTache.focus();
    return;
  }

  messageErreur.textContent = "";
  taches.push({
    id: Date.now(),
    texte: texte,
    terminee: false
  });
  champTache.value = "";
  sauverTaches();
  afficherTaches();
});

boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    filtre = bouton.getAttribute("data-filtre");
    boutonsFiltre.forEach(function (autre) {
      autre.setAttribute("aria-pressed", autre === bouton ? "true" : "false");
    });
    afficherTaches();
  });
});

afficherTaches();
