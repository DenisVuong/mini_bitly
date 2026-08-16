import pg from 'pg';
import dotenv from 'dotenv';

// Charge le fichier .env qui se trouve à la racine du projet
dotenv.config({ path: '../../../.env' });

const { Client } = pg;

const client = new Client({
    user: process.env.POSTGRES_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.POSTGRES_DB || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'admin',
    port: 5432,
});

async function createLinksTable() {
    try {
        console.log("✅ Connecté à PostgreSQL avec succès !");

        // Création d'une table de test
        await client.query(`
      CREATE TABLE IF NOT EXISTS links (
        id SERIAL PRIMARY KEY,
        original_url VARCHAR(255) NOT NULL,
        short_url VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log("✅ Table 'links' vérifiée/créée.");
    } catch (erreur) {
        console.error("❌ Erreur lors de la création de la table", erreur);
    }
}

// Fonction qui vérifie si l'URL existe déjà dans la base de données
export async function urlExistsInDb(originalUrl) {
    try {
        const query = 'SELECT * FROM links WHERE original_url = $1';
        const res = await client.query(query, [originalUrl]);

        // Si on trouve au moins une ligne, c'est que l'URL existe
        return res.rows.length > 0;
    } catch (error) {
        console.error("❌ Erreur lors de la vérification de l'URL :", error);
        throw error;
    }
}

export async function getShortUrlByOriginalUrl(originalUrl) {
    try {
        const query = 'SELECT short_url FROM links WHERE original_url = $1';
        const res = await client.query(query, [originalUrl]);
        if (res.rows.length > 0) {
            return res.rows[0].short_url;
        }
        return null;
    } catch (error) {
        console.error("❌ Erreur lors de la récupération de l'URL courte :", error);
        throw error;
    }
}

// Fonction pour sauvegarder l'URL et son code court dans la base de données
export async function saveUrlInDb(originalUrl, shortUrl) {
    try {
        const query = 'INSERT INTO links (original_url, short_url) VALUES ($1, $2)';
        await client.query(query, [originalUrl, shortUrl]);
        console.log(`✅ URL sauvegardée : ${originalUrl} -> ${shortUrl}`);
    } catch (error) {
        console.error("❌ Erreur lors de la sauvegarde de l'URL :", error);
        throw error;
    }
}

export async function shortUrlExistsInDb(shortUrl) {
    try {
        const query = 'SELECT * FROM links WHERE short_url = $1';
        const res = await client.query(query, [shortUrl]);
        return res.rows.length > 0;
    } catch (error) {
        console.error("❌ Erreur lors de la vérification du lien court :", error);
        throw error;
    }
}

export async function getOriginalUrlByShortUrl(shortUrl) {
    try {
        const query = 'SELECT original_url FROM links WHERE short_url = $1';
        const res = await client.query(query, [shortUrl]);
        if (res.rows.length > 0) {
            return res.rows[0].original_url;
        }
        return null;
    } catch (error) {
        console.error("❌ Erreur lors de la recherche de l'URL originale :", error);
        throw error;
    }
}

async function demarrerAppli() {
    try {
        // Étape A : Connecter la base de données
        await client.connect();
        console.log("🔌 Connecté à PostgreSQL");

        // Étape B : Vérifier/Créer les tables
        await createLinksTable();

        // Étape C : Démarrer le reste de ton application
        // C'est ici que tu mettrais ton serveur web (comme Express.js) en route,
        // ou que tu ferais tes premiers INSERT / SELECT.
        console.log("🚀 L'application est démarrée et prête à être utilisée !");

    } catch (erreur) {
        console.error("❌ Erreur critique au démarrage :", erreur);
    }
}

demarrerAppli();