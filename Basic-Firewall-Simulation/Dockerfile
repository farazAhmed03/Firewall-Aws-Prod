FROM node:latest
RUN npm install -g nodemon 
COPY . /usr/share/nginx/html
RUN npm install
EXPOSE 3000
CMD [ "node", "server.js"]
