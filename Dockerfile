FROM node:alpine

# 1. Set the correct sub-directory as the working directory
WORKDIR /app/docker-nodejs

# 2. Copy dependency definitions first
COPY package*.json ./

# 3. Install packages in the correct directory (/app/docker-nodejs/)
RUN npm install

# 4. Copy the rest of the source files
COPY . .

EXPOSE 3000

ENV MONGO_URI=mongodb://admin:admin123@mongodb:27017/docker-nodejs-db?authSource=admin
ENV NODE_ENV=development

# 5. Starts server.js successfully inside the working directory
CMD ["node", "server.js"]
