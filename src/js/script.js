/*
 * Menu mobile
 * Pages où on le voit : toutes les pages du site
 */
const bouton = document.querySelector(".menu-toggle");
const entete = document.querySelector(".site-header");

if (bouton && entete) {
  const icone = bouton.querySelector("img");

  const basculer = () => {
    const ouvert = bouton.getAttribute("aria-expanded") === "true";
    bouton.setAttribute("aria-expanded", String(!ouvert));
    bouton.setAttribute("aria-label", ouvert ? "Ouvrir le menu" : "Fermer le menu");
    entete.classList.toggle("menu-ouvert", !ouvert);
    icone.src = ouvert ? "assets/icons/menu.avif" : "assets/icons/x.avif";
  };

  bouton.addEventListener("click", basculer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && entete.classList.contains("menu-ouvert")) {
      basculer();
      bouton.focus();
    }
  });
}
/*
 * Visionneuse de photos (ticket n° 3)
 * Pages où on la voit :
 *   - gaia.html   : fiche de Gaïa
 *   - hector.html : fiche d’Hector
 * (à compléter avec l’adresse complète du site une fois en ligne)
 */
const photos = [...document.querySelectorAll(".photo-principale img, .galerie img")];

if (photos.length > 0) {
  const svg = (chemin) =>
    `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${chemin}</svg>`;

  const dialogue = document.createElement("dialog");
  dialogue.className = "visionneuse";
  dialogue.setAttribute("aria-label", "Photos agrandies");
  dialogue.innerHTML = `
    <button class="visionneuse-fermer" type="button" aria-label="Fermer la photo">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button>
    <figure>
      <img class="visionneuse-image" src="" alt="">
      <figcaption class="visionneuse-legende"></figcaption>
    </figure>
    <p class="visually-hidden visionneuse-statut" aria-live="polite"></p>
    <button class="visionneuse-precedent" type="button" aria-label="Photo précédente">${svg('<path d="m15 18-6-6 6-6"/>')}</button>
    <button class="visionneuse-suivant" type="button" aria-label="Photo suivante">${svg('<path d="m9 18 6-6-6-6"/>')}</button>
  `;
  document.body.append(dialogue);

  const image = dialogue.querySelector(".visionneuse-image");
  const legende = dialogue.querySelector(".visionneuse-legende");
  const statut = dialogue.querySelector(".visionneuse-statut");
  const precedent = dialogue.querySelector(".visionneuse-precedent");
  const suivant = dialogue.querySelector(".visionneuse-suivant");
  let courante = 0;

  const afficher = (index) => {
    courante = (index + photos.length) % photos.length;
    const photo = photos[courante];
    const texte = photo.closest("figure")?.querySelector("figcaption")?.textContent.trim() ?? "";

    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt;
    legende.textContent = texte;
    legende.hidden = texte === "";
    statut.textContent = `Photo ${courante + 1} sur ${photos.length} : ${photo.alt}`;
  };

  photos.forEach((photo, index) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "photo-ouvrir";
    bouton.setAttribute("aria-label", `Agrandir la photo : ${photo.alt}`);
    photo.replaceWith(bouton);
    bouton.append(photo);
    bouton.addEventListener("click", () => {
      afficher(index);
      dialogue.showModal();
    });
  });

  if (photos.length < 2) {
    precedent.hidden = true;
    suivant.hidden = true;
  }

  dialogue.querySelector(".visionneuse-fermer").addEventListener("click", () => dialogue.close());
  precedent.addEventListener("click", () => afficher(courante - 1));
  suivant.addEventListener("click", () => afficher(courante + 1));

  dialogue.addEventListener("click", (e) => {
    if (e.target === dialogue) dialogue.close();
  });

  dialogue.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") afficher(courante - 1);
    if (e.key === "ArrowRight") afficher(courante + 1);
  });
}