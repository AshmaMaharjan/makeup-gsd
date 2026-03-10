import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_PATH = path.join(process.cwd(), "glamcart.db");
const SCHEMA_PATH = path.join(process.cwd(), "src", "lib", "schema.sql");

let _db: Database.Database | null = null;

function getDatabase(): Database.Database {
  if (_db) return _db;

  _db = new Database(DB_PATH);

  // Enable WAL mode for better concurrency
  _db.pragma("journal_mode = WAL");

  // Enable foreign keys
  _db.pragma("foreign_keys = ON");

  // Read and execute schema on first connection
  const schema = fs.readFileSync(SCHEMA_PATH, "utf-8");
  _db.exec(schema);

  return _db;
}

const db = getDatabase();

export default db;
