import type { Request, Response } from 'express';
import { getAllGames, getGameById, deleteGameById, addGame, updateGameById  } from '../services/game.service.js';

//GET /api/games
export function listGames(_req: Request, res: Response) {
    res.status(200).json(getAllGames());
}

// GET /api/games/:id
export function getGame(req: Request<{id: string}>, res: Response) {
    res.status(200).json(getGameById(req.params.id));
}

//DELETE /api/games/:id
export function removeGame(req: Request<{id: string}>, res: Response) {
    deleteGameById(req.params.id)
    res.status(204).end();
}

// POST /api/games
export function createNewGame(req: Request, res: Response) {
    res.status(201).json(addGame(req.body));
}

// PUT /api/games/:id
export function editGame(req: Request<{id: string}>, res: Response) {
    res.status(200).json(updateGameById(req.params.id, req.body));
}