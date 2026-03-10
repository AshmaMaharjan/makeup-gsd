import { neon, NeonQueryFunction } from "@neondatabase/serverless";

// During build, DATABASE_URL may not be set. Provide a dummy to avoid crash.
// All DB pages use force-dynamic so they won't actually query at build time.
const connectionString = process.env.DATABASE_URL || "postgresql://dummy:dummy@localhost/dummy";

const sql: NeonQueryFunction<false, false> = neon(connectionString);

export default sql;

// Helper for dynamic queries with positional parameters ($1, $2, etc.)
export async function query<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (sql as any)(text, params) as Promise<T[]>;
}
