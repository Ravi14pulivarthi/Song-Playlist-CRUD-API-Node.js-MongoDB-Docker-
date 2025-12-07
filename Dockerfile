# Use official Node image
FROM node:18

# Inside container app folder
WORKDIR /app

# Copy package files first (for faster builds)
COPY package*.json ./

# Install dependencies (includes dev deps like nodemon)
RUN npm install

# Copy all project files
COPY . .

# App will run on 5000
EXPOSE 5000

# Start the app (same as: npm run dev)
CMD ["npm", "run", "dev"]
