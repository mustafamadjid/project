FROM node:20-alpine

# Set working dir
WORKDIR /usr/src/app

# Copy package files dulu (lebih caching)
COPY package*.json ./

# Install dependencies (tanpa devDependencies)
RUN npm install --omit=dev

# Copy source code
COPY . .

# Cloud Run listen di port 8080
ENV PORT=8080
EXPOSE 8080

# Jalankan app
CMD ["node", "src/index.js"]
