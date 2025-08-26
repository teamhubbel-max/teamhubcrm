FROM node:20-alpine as build
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm ci || npm i
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY package.json ./package.json
RUN npm i --omit=dev && npm i serve@14.2.1 -g
EXPOSE 8080
CMD ["serve", "-s", "dist", "-l", "${PORT:-8080}"]


