FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libc6-dev \
    python3 \
    default-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

RUN useradd -m -u 1001 sandbox
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev

COPY tsconfig.json ./
COPY src ./src
RUN npx tsc && chown -R sandbox:sandbox /app

USER sandbox
EXPOSE 4001
CMD ["node", "dist/index.js"]
