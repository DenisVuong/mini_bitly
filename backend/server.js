import express from 'express';
import cors from 'cors';
import shortenerRoutes from './src/routes/shortenerRoutes.js';

const app = express();
const port = 3000;

// Permet d'accepter les requêtes du frontend (ex: React sur le port 5173)
app.use(cors());

// Permet à l'API de lire le JSON envoyé par le client
app.use(express.json());

// Routes principales
app.use('/api', shortenerRoutes);
// La route de redirection (/:shortUrl) doit attraper ce qui est à la racine, 
// mais ici on l'a mise dans '/api'. Ce n'est pas grave, on peut soit monter sur '/api' soit sur '/'.
// On va monter sur '/' pour la redirection, et '/api' pour la création
app.use('/', shortenerRoutes);

// Lancement du serveur
app.listen(port, () => {
    console.log(`L'API tourne sur http://localhost:${port}`);
});