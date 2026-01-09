import initSqlJs from 'sql.js';
import * as fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'database.sqlite');

async function viewDatabase() {
  try {
    if (!fs.existsSync(dbPath)) {
      console.log('Database file does not exist yet. Start the server first to create it.');
      return;
    }

    const SQL = await initSqlJs();
    const buffer = fs.readFileSync(dbPath);
    const db = new SQL.Database(new Uint8Array(buffer));

    console.log('\n=== USERS TABLE ===\n');
    const users = db.exec('SELECT id, name, email, createdAt FROM users');
    if (users.length > 0 && users[0].values.length > 0) {
      console.log('ID | Name | Email | Created At');
      console.log('---|------|-------|------------');
      users[0].values.forEach(row => {
        console.log(`${row[0]} | ${row[1]} | ${row[2]} | ${row[3]}`);
      });
      console.log(`\nTotal users: ${users[0].values.length}`);
    } else {
      console.log('No users found.');
    }

    console.log('\n=== ITEMS TABLE ===\n');
    const items = db.exec('SELECT id, title, description, userId, createdAt FROM items');
    if (items.length > 0 && items[0].values.length > 0) {
      console.log('ID | Title | Description | User ID | Created At');
      console.log('---|-------|-------------|---------|------------');
      items[0].values.forEach(row => {
        const desc = row[2] ? (row[2].length > 30 ? row[2].substring(0, 30) + '...' : row[2]) : '(empty)';
        console.log(`${row[0]} | ${row[1]} | ${desc} | ${row[3]} | ${row[4]}`);
      });
      console.log(`\nTotal items: ${items[0].values.length}`);
    } else {
      console.log('No items found.');
    }

    console.log('\n=== TABLE STRUCTURE ===\n');
    const tables = db.exec("SELECT name FROM sqlite_master WHERE type='table'");
    if (tables.length > 0) {
      tables[0].values.forEach(tableName => {
        const schema = db.exec(`SELECT sql FROM sqlite_master WHERE name='${tableName[0]}'`);
        if (schema.length > 0 && schema[0].values.length > 0) {
          console.log(`\n${tableName[0]}:`);
          console.log(schema[0].values[0][0]);
        }
      });
    }

    db.close();
  } catch (error) {
    console.error('Error viewing database:', error);
  }
}

viewDatabase();

