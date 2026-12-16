FROM node:26-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production
ENV PORT=5000
ENV DB_PATH=/usr/src/app/data/students.db

RUN mkdir -p /usr/src/app/data

EXPOSE 5000

CMD ["node", "server.js"]