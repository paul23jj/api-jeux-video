// Configure Express, les routes, la documentation Swagger et la gestion des erreurs.

import express from 'express';
import type {Request, Response, NextFunction} from 'express';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yaml';
import fs from 'node:fs';
import path from 'node:path';
import {projectRoot} from './config/paths.js';
//import {gameRoutes} from './routes/game.routes.js';
//import {HttpError} from './services/game.service.js';

// 1. Créer l'application et lui permettre de lire les requêtes JSON.
export const app = express();
app.use(express.json());

// 2. Ajouter une page d'accueil pour vérifier que l'API fonctionne.
app.get('/', (_req, res) => {
    res.json({message: 'API Jeux Vidéo opérationnelle'});
});

// 3. Lire la documentation et l'afficher avec Swagger.
const swaggerPath = path.join(projectRoot, 'docs/openapi.yaml');
const swaggerText = fs.readFileSync(swaggerPath, 'utf8');
const document = YAML.parse(swaggerText);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(document));
