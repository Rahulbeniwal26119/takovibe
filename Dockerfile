FROM node:22-bookworm-slim AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
RUN npm install --prefix /tmp/trace --no-audit --no-fund @vercel/nft@0.29.4
COPY . .

ARG PUBLIC_API_URL=https://backend.takovibe.com
ARG PUBLIC_GOOGLE_CLIENT_ID=""
ARG PUBLIC_TURNSTILE_SITE_KEY=""
ARG PUBLIC_ENABLE_MOBILE_DOCK=""
ARG NODE_OPTIONS=--max-old-space-size=4096
# Astro 4 uses these placeholders to resolve private variables at runtime.
RUN ASTRO_TELEMETRY_DISABLED=1 \
    EXECUTION_API_URL=runtime MATH_OCR_URL=runtime EXECUTION_TOKEN=runtime \
    OPENAI_API_KEY=runtime LLAMA_CLOUD_API_KEY=runtime SITE_URL=runtime \
    IMAGEKIT_PRIVATE_KEY=runtime IMAGEKIT_PUBLIC_KEY=runtime IMAGEKIT_URL_ENDPOINT=runtime \
    npm run build

# Copy the dependencies of each emitted server module for the runtime stage.
RUN <<'SH'
node --input-type=module <<'JS'
import { cpSync, mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire('/tmp/trace/package.json');
const { nodeFileTrace } = require('@vercel/nft');
const entries = readdirSync('dist/server', { recursive: true })
  .filter((file) => /\.(mjs|cjs|js)$/.test(file))
  .map((file) => join('dist/server', file));
const { fileList } = await nodeFileTrace(entries);

mkdirSync('/runtime/node_modules', { recursive: true });
for (const file of fileList) {
  if (file.startsWith('node_modules/')) {
    const target = join('/runtime', file);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(file, target, { verbatimSymlinks: true });
  }
}
JS
SH

FROM node:22-bookworm-slim

WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321
COPY --from=build /runtime/node_modules ./node_modules
COPY --from=build /app/dist ./dist

USER node
EXPOSE 4321
CMD ["node", "dist/server/entry.mjs"]
