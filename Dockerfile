
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY server.js ./
COPY models/ ./models/

RUN chown -R node:node /app

USER node

ENV PORT=3000

EXPOSE 3000

CMD ["node", "server.js"]
