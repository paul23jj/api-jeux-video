// Exécute les requêtes SQL sur la table games. Aucune règle métier ici : seulement de l'accès aux données.

import {db} from '../database/database.js';
import {Game} from '../models/game.model.js';
import type {CreateGameInput} from '../models/game.model.js';

// Forme d'une ligne telle que SQLite la renvoie (noms de colonnes SQL, en snake_case).
interface GameRow {
    id: number;
    title: string;
    editor: string;
    release_year: number;
    genre: string;
    rating: number;
}

// Transforme une ligne SQL en objet Game (release_year -> releaseYear).
function toGame(row: GameRow): Game {
    return new Game(row.id, row.title, row.editor, row.release_year, row.genre, row.rating);
}

// Récupérer tous les jeux.
export function findAllGames(): Game[] {
    const rows = db.prepare('SELECT * FROM games ORDER BY id').all() as GameRow[];
    return rows.map(toGame);
}

// Récupérer un jeu par son id. Renvoie undefined s'il n'existe pas.
export function findGameById(id: number): Game | undefined {
    const row = db.prepare('SELECT * FROM games WHERE id = ?').get(id) as GameRow | undefined;
    return row ? toGame(row) : undefined;
}

// Ajouter un jeu et renvoyer le jeu créé (avec l'id généré par SQLite).
export function createGame(input: CreateGameInput): Game {
    const result = db.prepare(
        'INSERT INTO games (title, editor, release_year, genre, rating) ' +
        'VALUES (@title, @editor, @releaseYear, @genre, @rating)'
    ).run(input);
    return new Game(Number(result.lastInsertRowid), input.title, input.editor, input.releaseYear, input.genre, input.rating);
}

// Remplacer toutes les infos d'un jeu. Renvoie undefined si aucun jeu n'a cet id.
export function updateGame(id: number, input: CreateGameInput): Game | undefined {
    const result = db.prepare(
        'UPDATE games SET title = @title, editor = @editor, release_year = @releaseYear, ' +
        'genre = @genre, rating = @rating WHERE id = @id'
    ).run({...input, id});
    if (result.changes === 0) return undefined;
    return new Game(id, input.title, input.editor, input.releaseYear, input.genre, input.rating);
}

// Supprimer un jeu. Renvoie true si une ligne a été supprimée, false si l'id n'existait pas.
export function deleteGame(id: number): boolean {
    const result = db.prepare('DELETE FROM games WHERE id = ?').run(id);
    return result.changes > 0;
}
