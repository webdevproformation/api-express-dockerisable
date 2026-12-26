FROM node:20-alpine

ENV NODE_ENV=production \
    PORT=3000

WORKDIR /app

# 1) Dépendances d'abord (pour le cache)
COPY package*.json ./
RUN npm ci --omit=dev

# 2) Code source ensuite
COPY src/ ./src/

# 3) Utilisateur non-root (fourni par l'image node)
USER node

EXPOSE 3000

# appel la route que l'on a créé dans l'API express
# toutes les 30s
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["node", "src/server.js"]