// ------- FONCTIONS

function onClickItem(event)
{
    /*
     * event.currentTarget représente la balise qui a déclenché l'évènement
     * sur lequel on a installé le gestionnaire d'évènement de clic.
     */

    // 1- Récupération du fichier (le <li>) qui a déclenché l'évènement.
    const file = event.currentTarget;

    // 2- Activation ou désactivation de la classe CSS de sélection.
    file.classList.toggle('selected');

    // 3- Recherche de tous les éléments sélectionnés.
    const selectedFiles = document.querySelectorAll('.file-list .selected');

    // 4- Mise à jour du message indiquant le nombre de fichiers sélectionnés.
    if(selectedFiles.length == 0)
    {
        selectedCount.textContent = 'Aucun élément sélectionné.';
    }
    else
    {
        selectedCount.textContent = `Il y a ${selectedFiles.length} éléments sélectionné(s).`;
    }
}


// ------- CODE PRINCIPAL -------

// 1- Recherche de tous les <li> de la liste de fichiers.
const files = document.querySelectorAll('.file-list li');

// 2- Recherche du paragraphe <p> affichant le nombre d'éléments sélectionnés.
const selectedCount = document.querySelector('.selected-count');

// 3- Boucle sur la liste de fichiers pour installer un gestionnaire d'évènement de clic (fonction onClickItem).
for(const file of files)
{
    // Pour chaque <li> il faut installer un gestionnaire d'évènement de clic.
    file.addEventListener('click', onClickItem);
}
/*
 * Variante avec boucle for :
 *
 * for(let index = 0; index < files.length; index++)
 * {
 *     files[index].addEventListener('click', onClickItem);
 * }
 *
 */