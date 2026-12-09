// Ouvre la connexion à la base SQLite et l'exporte pour le reste de l'application.

import Database from 'better-sqlite3';
import path from 'node:path';
import {projectRoot} from '../config/paths.js';

// Chemin absolu vers le fichier de la base.
const dbPath = path.join(projectRoot, 'src/database/game.db');

// fileMustExist : si game.db est introuvable, on plante tout de suite avec un message clair,
// au lieu de créer en douce une base vide (ce qui donnerait plus tard « no such table: games »).
export const db = new Database(dbPath, {fileMustExist: true});
