FROM node:18-alpine3.19

WORKDIR /app

# install dependencies (dev deps needed for ts-node-dev in dev mode)
COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund || npm install

# copy source
COPY . .

ENV NODE_ENV=development
EXPOSE 8000

CMD ["npm", "run", "dev"]
