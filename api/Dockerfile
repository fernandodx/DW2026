FROM node:22-alpine
WORKDIR /app
COPY api/package*.json ./api/
COPY api/prisma ./api/prisma
RUN cd api && npm install
COPY api/src ./api/src
COPY banco_mock/db.json ./banco_mock/db.json
EXPOSE 3001
WORKDIR /app/api
CMD ["npm", "run", "start:prod"]
