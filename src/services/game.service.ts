import { findAllGames, findGameById, deleteGame, createGame, updateGame } from '../repositories/game.repository.js';
import { Game, CreateGameInput } from '../models/game.model.js';

export class HttpError extends Error {
    status: number;
    details?: string[];

    constructor(status: number, message: string, details?: string[]) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

function parseId(rawId: string): number {
    if (!/^[1-9][0-9]*$/.test(rawId)) {
        throw new HttpError(400, 'Identifiant invalide');
    }
    return Number(rawId);
}

export function getAllGames(): Game[] {
    return findAllGames();
}

export function getGameById(rawId: string): Game {
    const id = parseId(rawId);
    const game = findGameById(id);
    if(!game) {
        throw new HttpError(404, 'Jeu introuvable')
    }
    return game;
}

export function deleteGameById(rawId: string): void {
    const id = parseId(rawId);
    const deleted = deleteGame(id);
    if(!deleted) {
        throw new HttpError(404, 'Jeu introuvable')
    }
}

// Vérifie le corps envoyé par le client et renvoie des données propres.
function validateGameInput(body: unknown): CreateGameInput {
    // Le corps doit être un objet JSON (pas null, pas une liste, pas un nombre...).
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        throw new HttpError(400, 'Données invalides', ['Le corps doit être un objet JSON']);
    }
    const data = body as Record<string, unknown>;
    const details: string[] = [];

    // title : un texte non vide, même après suppression des espaces.
    if (typeof data.title !== 'string' || data.title.trim() === '') {
        details.push('Le titre est obligatoire');
    }

    if (typeof data.editor !== 'string' || data.editor.trim() === '') {
        details.push('L\'éditeur est obligatoire');
    }

    // releaseYear : un nombre entier entre 1950 et 2100 inclus.
    if (
        !Number.isInteger(data.releaseYear) ||
        (data.releaseYear as number) < 1950 ||
        (data.releaseYear as number) > 2100
    ) {
        details.push("L'année de sortie doit être un entier entre 1950 et 2100");
    }

    if (typeof data.genre !== 'string' || data.genre.trim() === '') {
        details.push('Le genre est obligatoire');
    }

    // rating : un nombre (décimal autorisé) entre 0 et 10 inclus.
    if (
        typeof data.rating !== 'number' ||
        !Number.isFinite(data.rating) ||
        data.rating < 0 ||
        data.rating > 10
    ) {
        details.push('La note doit être comprise entre 0 et 10');
    }
    if (details.length > 0) {
        throw new HttpError(400, 'Données invalides', details);
    }

    return {
        title: (data.title as string).trim(),
        editor: (data.editor as string).trim(),
        releaseYear: data.releaseYear as number,
        genre: (data.genre as string).trim(),
        rating: data.rating as number
    };
}

export function addGame(body: unknown): Game {
    const input = validateGameInput(body);
    return createGame(input)
}

export function updateGameById(rawId: string, body: unknown): Game {
    const id = parseId(rawId);
    const input = validateGameInput(body);
    const game = updateGame(id, input);
    if(!game) {
        throw new HttpError(404, 'Jeu introuvable')
    }
    return game
}