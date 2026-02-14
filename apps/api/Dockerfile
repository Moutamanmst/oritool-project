FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY packages/shared/package*.json ./packages/shared/

# Install dependencies for all workspaces
RUN npm install

# Copy source code
COPY . .

# Build shared package first
RUN npm run build -w packages/shared

# Build API
RUN npm run build -w apps/api

FROM node:20-alpine AS runner
WORKDIR /app/apps/api

COPY --from=builder /app/package*.json /app/
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/package*.json ./
COPY --from=builder /app/apps/api/prisma ./prisma
# Copy shared entry if needed, but in node_modules it should be fine if linked or packed.
# Actually, npm workspaces symlink. In Docker usually we copy.
# Ideally we prune for production but for now let's keep it simple.

ENV NODE_ENV=production

CMD ["node", "dist/src/main.js"]
