import { getOriginalUrlByShortUrl } from '../models/bd.js';

export const getUrl = async (req, res) => {
    try {
        const { shortUrl } = req.params;

        // Chercher le code dans la base de données
        const originalUrl = await getOriginalUrlByShortUrl(shortUrl);

        if (!originalUrl) {
            // Si introuvable
            return res.status(404).json({ error: "Page non trouvée." });
        }

        // On redirige vers l'URL d'origine (Code 301 Redirect)
        return res.redirect(301, originalUrl);
    } catch (error) {
        console.error("Erreur lors de la redirection :", error);
        return res.status(500).json({ error: "Erreur interne du serveur." });
    }
};
