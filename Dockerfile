# Build stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

ENV PORT=3000

COPY --from=build /app/dist/protfolio-site ./dist/protfolio-site

USER node

EXPOSE 3000

CMD ["node", "dist/protfolio-site/server/server.mjs"]
