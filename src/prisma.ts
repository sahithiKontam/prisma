import 'dotenv/config'
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

function buildPgConfigFromDatabaseUrl(url?: string) {
  if (!url) return { connectionString: "" };
  try {
    const u = new URL(url);
    const config: any = {
      host: u.hostname,
      port: u.port ? parseInt(u.port, 10) : undefined,
      user: u.username,
      password: u.password !== undefined ? String(u.password) : undefined,
      database: u.pathname ? u.pathname.replace(/^\//, "") : undefined,
      connectionString: url,
    };
    return config;
  } catch (e) {
    return { connectionString: url };
  }
}

const poolConfig = buildPgConfigFromDatabaseUrl(process.env.DATABASE_URL);
const adapter = new PrismaPg(poolConfig);

export const prisma = new PrismaClient({ adapter });
