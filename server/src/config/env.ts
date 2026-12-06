import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  PORT: z.coerce.number().default(4000),

  DATABASE_URL: z.string().url(),

  CLIENT_URL: z.string().url().default("http://localhost:3000"),

  JWT_SECRET: z.string(),
});

export const env = envSchema.parse(process.env);
