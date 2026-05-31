import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

const DEFAULT_PORT = 4000;
const port = Number(process.env.PORT ?? DEFAULT_PORT);

if (!Number.isFinite(port) || port < 1 || port > 65535) {
  console.error(`Invalid PORT: "${process.env.PORT}". Must be a number between 1 and 65535.`);
  process.exit(1);
}

const ALLOWED_ORIGIN = process.env.CORS_ORIGIN ?? "https://memori.systems";

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};

function setCors(request: IncomingMessage, response: ServerResponse) {
  const origin = request.headers.origin;
  if (origin === ALLOWED_ORIGIN) {
    response.setHeader("Access-Control-Allow-Origin", origin);
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
}

function setSecurityHeaders(response: ServerResponse) {
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    response.setHeader(key, value);
  }
}

/** Simple per-IP rate limiter: max requests per window (ms). */
const RATE_LIMIT = { maxRequests: 60, windowMs: 60_000 };
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT.maxRequests;
}

// Periodically clean up expired rate limit entries
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap) {
    if (now > entry.resetAt) rateLimitMap.delete(ip);
  }
}, RATE_LIMIT.windowMs);

const server = createServer((request, response) => {
  const clientIp = (request.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim()
    ?? request.socket.remoteAddress
    ?? "unknown";

  setSecurityHeaders(response);
  setCors(request, response);

  // Handle CORS preflight
  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  // Rate limiting
  if (isRateLimited(clientIp)) {
    response.writeHead(429, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ error: "Too many requests" }));
    return;
  }

  if (request.url === "/health") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ status: "ok", service: "memori-backend" }));
    return;
  }

  response.writeHead(404, { "Content-Type": "application/json" });
  response.end(JSON.stringify({ error: "Not found" }));
});

server.listen(port, () => {
  console.log(`Memori backend listening on http://127.0.0.1:${port}`);
});
