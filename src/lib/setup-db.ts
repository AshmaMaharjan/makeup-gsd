import { neon } from "@neondatabase/serverless";
import fs from "fs";
import path from "path";
import "dotenv/config";

const sql = neon(process.env.DATABASE_URL!);

async function setup() {
  const schemaPath = path.join(process.cwd(), "src", "lib", "schema.sql");
  const schema = fs.readFileSync(schemaPath, "utf-8");

  // Split by semicolons and run each statement
  const statements = schema
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  console.log("Setting up database schema...\n");

  for (const statement of statements) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (sql as any).query(statement);
    const firstLine = statement.split("\n")[0];
    console.log(`  ✓ ${firstLine}`);
  }

  console.log("\nSchema setup complete!");
}

setup().catch(console.error);
