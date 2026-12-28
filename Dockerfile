FROM node:20-alpine

ENV NODE_ENV=production \
    PORT=3000

WORKDIR /app

COPY package*.json ./

RUN npm ci 

COPY src/ ./src/

EXPOSE 3000

USER node

HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD [ "node" , "src/server.js" ]