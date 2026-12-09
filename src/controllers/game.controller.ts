import type { Request, Response } from 'express';
import { getAllGames, getGameById, deleteGameById } from '../services/game.service.js';

//GET /api/games
export function listGames(_req: Request, res: Response) {
    res.status(200).json(getAllGames());
}

// GET /api/games/:id
export function getGame(req: Request<{id: string}>, res: Response) {
    res.status(200).json(getGameById(req.params.id));
}

export function removeGame(req: Request<{id: string}>, res: Response) {
    deleteGameById(req.params.id)
    res.status(204).end();
}