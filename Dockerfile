FROM node:24-slim AS build
WORKDIR /app
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
RUN pnpm prune --prod

FROM node:24-slim AS production
WORKDIR /app
RUN chown -R node:node /app
USER node
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./


EXPOSE 3000

ENTRYPOINT [ "node", "dist/main.js" ]