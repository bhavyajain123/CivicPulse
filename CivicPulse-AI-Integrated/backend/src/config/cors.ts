
import type { CorsOptions } from "cors";

const defaultOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://civicpulse-frontend-delta.vercel.app",
];

const envOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = [
  ...new Set([...defaultOrigins, ...envOrigins]),
];

// Every Vercel deployment gets its own URL; accept all of this account's.
const vercelDeployment =
  /^https:\/\/[a-z0-9-]+-bhavy1907-7852s-projects\.vercel\.app$/;

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (
      !origin ||
      allowedOrigins.includes(origin) ||
      vercelDeployment.test(origin)
    ) {
      return callback(null, true);
    }

    console.error("Blocked CORS origin:", origin);
    return callback(new Error(`Origin ${origin} not allowed by CORS`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

export default corsOptions;
