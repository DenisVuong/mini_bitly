# Utiliser l'image officielle Node.js
FROM node:22-alpine

# Définir le dossier de travail dans le conteneur
WORKDIR /app

# Copier uniquement les fichiers de dépendances en premier (pour le cache)
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du code
COPY . .

# Exposer le port du backend
EXPOSE 3000

# Lancer le serveur
CMD ["node", "server.js"]
