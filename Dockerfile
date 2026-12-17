
# Use Node.js 22 LTS
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY server.js ./

# Copy test files (optional for runtime, not needed here)

# Application port
ENV PORT=3000

# Expose application port
EXPOSE 3000

# Run the application
CMD ["node", "server.js"]
