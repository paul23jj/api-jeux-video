import { Router } from 'express';
import { listGames, getGame, removeGame, createNewGame  } from '../controllers/game.controller.js';

export const gameRoutes = Router();

gameRoutes.get('/', listGames);
gameRoutes.get('/:id', getGame);
gameRoutes.delete('/:id', removeGame);
gameRoutes.post('/', createNewGame);