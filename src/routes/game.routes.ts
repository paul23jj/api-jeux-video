import { Router } from 'express';
import { listGames, getGame, removeGame, createNewGame, editGame  } from '../controllers/game.controller.js';

export const gameRoutes = Router();

gameRoutes.get('/', listGames);
gameRoutes.get('/:id', getGame);
gameRoutes.post('/', createNewGame);
gameRoutes.put('/:id', editGame);
gameRoutes.delete('/:id', removeGame);
