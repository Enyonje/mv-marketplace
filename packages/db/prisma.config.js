import { defineConfig } from "@prisma/config";
import * as dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

export default defineConfig({
  schema: "./schema.prisma",
  datasource: {
    provider: "postgresql",
    url: process.env.DATABASE_URL, // Prisma 7 requires this here
  },
  migrations: {
    path: "./prisma/migrations",
    seed: "ts-node ./prisma/seed.ts",
  },
});