import { findAllGames, findGameById, deleteGame } from '../repositories/game.repository.js';
import { Game } from '../models/game.model.js';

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