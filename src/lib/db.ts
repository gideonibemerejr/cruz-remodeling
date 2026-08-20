import { Pool } from "pg";

// Standard node-postgres pool on the Node runtime. Portable across managed
// Postgres providers; use the provider's pooled connection string in
// DATABASE_URL (dossier section 6, migration/portability).
declare global {
	var __cruzDbPool: Pool | undefined;
}

export function getPool(): Pool {
	if (!global.__cruzDbPool) {
		const connectionString = process.env.DATABASE_URL;
		if (!connectionString) {
			throw new Error("DATABASE_URL is not configured");
		}
		global.__cruzDbPool = new Pool({
			connectionString,
			max: 3,
			idleTimeoutMillis: 30_000,
			connectionTimeoutMillis: 10_000,
		});
	}
	return global.__cruzDbPool;
}

export const CODE_VERSION =
	process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ?? "dev";
