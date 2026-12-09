// Centralise les chemins du projet.

import {fileURLToPath} from 'node:url';

// Racine du projet (le dossier qui contient package.json), calculée à partir de ce fichier.
// Ça marche quel que soit le dossier depuis lequel on lance le serveur.
export const projectRoot = fileURLToPath(new URL('../../', import.meta.url));
