# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy Prisma schema
COPY prisma ./prisma/

# Generate Prisma Client
RUN npx prisma generate

# Copy source code
COPY . .

# Generate GraphQL types
RUN npm run codegen

# Build TypeScript
RUN npm run build

# Production stage
FROM node:18-alpine AS production

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install production dependencies and Prisma CLI (needed for migrations)
RUN npm ci --only=production && npm install prisma --save-dev

# Copy Prisma files
COPY prisma ./prisma/
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Copy built application
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src/schema/parking/schema.graphql ./src/schema/parking/schema.graphql

# Expose port
EXPOSE 4000

# Health check (simple port check)
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "require('http').get('http://localhost:4000', (r) => {process.exit(r.statusCode ? 0 : 1)}).on('error', () => process.exit(1))"

# Start the application
CMD ["node", "dist/index.js"]

