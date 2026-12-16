FROM node:20-alpine

WORKDIR /app

COPY package.json ./
COPY server.js ./
COPY index.html styles.css README.md ./
COPY data ./data
COPY js ./js

EXPOSE 3000

CMD ["node", "server.js"]
