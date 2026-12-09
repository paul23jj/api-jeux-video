import type { Request, Response } from 'express';
import { getAllGames } from '../services/game.service.js';

//GET /api/games
export function listGames(_req: Request, res: Response) {
    res.status(200).json(getAllGames());
}