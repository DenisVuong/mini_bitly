import { saveUrlInDb, shortUrlExistsInDb, getShortUrlByOriginalUrl } from '../models/bd.js';
import { shortlink } from '../utils/shortener.js';

// Fonction pour voir si le lien est valide
const isUrlValid = (url) => {
    try {
        const urlObj = new URL(url);
        // On vérifie que ça commence bien par http ou https pour éviter du texte au hasard
        return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
    } catch (error) {
        return false;
    }
}

// Fonction pour raccourcir l'URL
export const shortenUrl = async (req, res) => {
    // 1. Réception et Validation
    const url = req.body?.url;
    if (!url) {
        return res.status(400).json({ error: "URL is required" });
    }

    if (!isUrlValid(url)) {
        return res.status(400).json({ error: "Invalid URL. Please provide a valid link." });
    }

    try {
        // (Optionnel) Vérification si l'URL existe déjà
        const existingShortUrl = await getShortUrlByOriginalUrl(url);
        if (existingShortUrl) {
            const fullShortUrl = `${req.protocol}://${req.get('host')}/${existingShortUrl}`;
            return res.status(200).json({ shortUrl: fullShortUrl });
        }

        // 2. Génération & Vérification (Collision)
        let shortUrl;
        let isCollision = true;

        // Boucle pour générer un code unique (jusqu'à ce qu'on trouve un code qui n'existe pas)
        while (isCollision) {
            // Ton utilitaire shortlink s'attend à recevoir un ID numérique pour sa conversion base62.
            // On lui passe donc un grand nombre aléatoire.
            const randomId = Math.floor(Math.random() * 1000000000); 
            shortUrl = shortlink(randomId); // génère le code court
            isCollision = await shortUrlExistsInDb(shortUrl);
        }

        // 3. Sauvegarde
        await saveUrlInDb(url, shortUrl);

        // 4. Réponse
        const fullShortUrl = `${req.protocol}://${req.get('host')}/${shortUrl}`;
        return res.status(200).json({ shortUrl: fullShortUrl });
    } catch (error) {
        console.error("Erreur dans shortenUrl :", error);
        return res.status(500).json({ error: "Erreur interne du serveur." });
    }
}
