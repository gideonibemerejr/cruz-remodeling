// Applies checked-in SQL migrations from db/migrations in filename order.
// Run with the admin/migration credential, never the app runtime credential:
//   DATABASE_URL_ADMIN=postgres://... node scripts/migrate.mjs
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import pg from "pg";

const url = process.env.DATABASE_URL_ADMIN || process.env.DATABASE_URL;
if (!url) {
	console.error("Set DATABASE_URL_ADMIN (preferred) or DATABASE_URL");
	process.exit(1);
}

const dir = path.join(process.cwd(), "db", "migrations");
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();

const client = new pg.Client({ connectionString: url });
await client.connect();
try {
	await client.query(
		"CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())"
	);
	for (const file of files) {
		const { rowCount } = await client.query(
			"SELECT 1 FROM schema_migrations WHERE name = $1",
			[file]
		);
		if (rowCount > 0) {
			console.log(`skip  ${file}`);
			continue;
		}
		const sql = await readFile(path.join(dir, file), "utf8");
		await client.query("BEGIN");
		try {
			await client.query(sql);
			await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
			await client.query("COMMIT");
			console.log(`apply ${file}`);
		} catch (err) {
			await client.query("ROLLBACK");
			throw err;
		}
	}
} finally {
	await client.end();
}
console.log("migrations complete");
