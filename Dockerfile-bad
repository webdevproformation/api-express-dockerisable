# 1 image de base
FROM node:20-alpine

# 2 variables d'environnement

ENV NODE_ENV=production \
    PORT=3000

# 3 dossier de travail
WORKDIR /app

# 4 copy des fichiers package*.json
COPY . .

# 5  installation des dépendances clean install 
RUN npm ci 

# 7 documentation du port ouvert
EXPOSE 3000

# 8 sécurité changer le user qui exécute le projet dans le conteneur
# voir la documentation
USER node

# 9 santé du conteneur
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://localhost:3000/api/health || exit 1

# 10 lancer le serveur 
# guillemet et non apostrophes
CMD [ "node" , "src/server.js" ]

