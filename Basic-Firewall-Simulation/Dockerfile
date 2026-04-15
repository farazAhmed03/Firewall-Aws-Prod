# --- STAGE 1: Dependency Management ---
FROM cgr.dev/chainguard/node:latest AS dependencies
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# --- STAGE 2: Secure Production Runtime ---
FROM cgr.dev/chainguard/node:latest 
ENV NODE_ENV=production
WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .

USER node

# Healthcheck: Checks every 30s if the app is responding.
# If it fails 3 times, Docker/Kubernetes will mark it as "Unhealthy" and restart it.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://localhost:5000/').then(r => r.ok ? process.exit(0) : process.exit(1)).catch(() => process.exit(1))"

EXPOSE 5000

# Exec format (Correct for Graceful Shutdown)
CMD ["node", "server.js"]
