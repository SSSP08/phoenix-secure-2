FROM node:20-alpine

WORKDIR /app

# Install pnpm (or use npm - adjust as needed for your project)
RUN npm install -g pnpm

# Copy package files
COPY package*.json ./
COPY pnpm-lock.yaml* ./

# Install dependencies
RUN npm install

# Copy source code
COPY src ./src
COPY tsconfig*.json ./

EXPOSE 5000

CMD ["npm", "run", "dev"]
