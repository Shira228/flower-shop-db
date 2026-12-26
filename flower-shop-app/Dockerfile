FROM node:20-alpine
WORKDIR /flower-shop-app
COPY package.json .
RUN npm install
COPY . .
CMD npm start