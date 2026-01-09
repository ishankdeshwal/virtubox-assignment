import initSqlJs from 'sql.js';
import * as fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'database.sqlite');

let db = null;
let SQL = null;

// Initialize database
export async function initDatabase() {
  if (db) return db;

  SQL = await initSqlJs();

  // Load existing database or create new one
  let data = null;
  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath);
    data = new Uint8Array(buffer);
  }

  db = new SQL.Database(data);

  // Create users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create items table
  db.run(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      userId INTEGER NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Save database to file
  saveDatabase();

  console.log('Database initialized and tables created');
  return db;
}

// Save database to file
export function saveDatabase() {
  if (!db) return;
  try {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  } catch (error) {
    console.error('Error saving database:', error);
  }
}

// Database helper functions with synchronous-like API
export const dbHelpers = {
  prepare: (query) => {
    return {
      get: (...params) => {
        const stmt = db.prepare(query);
        if (params.length > 0) {
          stmt.bind(params);
        }
        const result = stmt.step() ? stmt.getAsObject() : null;
        stmt.free();
        saveDatabase();
        return result;
      },
      all: (...params) => {
        const stmt = db.prepare(query);
        if (params.length > 0) {
          stmt.bind(params);
        }
        const results = [];
        while (stmt.step()) {
          results.push(stmt.getAsObject());
        }
        stmt.free();
        saveDatabase();
        return results;
      },
      run: (...params) => {
        const stmt = db.prepare(query);
        if (params.length > 0) {
          stmt.bind(params);
        }
        stmt.step();
        stmt.free();
        // Get last insert rowid - need to execute a separate query
        const rowidResult = db.exec("SELECT last_insert_rowid() as id");
        const lastInsertRowid = rowidResult.length > 0 && rowidResult[0].values.length > 0 
          ? rowidResult[0].values[0][0] 
          : null;
        saveDatabase();
        return { lastInsertRowid };
      }
    };
  },
  exec: (query) => {
    db.run(query);
    saveDatabase();
  }
};

// Initialize on import
await initDatabase();

export default dbHelpers;
