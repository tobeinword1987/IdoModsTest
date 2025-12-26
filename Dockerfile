# Dockerfile for Express API server
FROM node
WORKDIR /app
COPY package.json .
RUN npm install
COPY config.js .
COPY .env .
COPY ./src ./src
COPY swagger-output.json .
CMD ["node", "./src/app.js"]
