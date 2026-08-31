# Étape 1 : Build de l'application
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# Étape 2 : Serveur Nginx pour la production
FROM nginx:alpine
# Copier les fichiers générés par le build dans le dossier public de nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Exposer le port 80 (qui sera redirigé par docker-compose)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
