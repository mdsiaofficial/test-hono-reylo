FROM oven/bun:latest
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install
COPY . .
ENV DATABASE_URL=postgres://postgres:postgres@db:5432/ecommerce
ENV PORT=3000
EXPOSE 3000
CMD ["bun", "run", "src/index.ts"]
