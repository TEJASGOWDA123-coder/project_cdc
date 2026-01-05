import Database from 'better-sqlite3'
import path from 'path'
import crypto from 'crypto'

const dbPath = path.join(process.cwd(), 'data.db')
const db = new Database(dbPath)

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS block_requests (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    usn TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    reason TEXT NOT NULL,
    file_url TEXT,
    status TEXT DEFAULT 'Submitted',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    text TEXT NOT NULL,
    author TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    request_id TEXT,
    FOREIGN KEY (request_id) REFERENCES block_requests(id)
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS audit_logs (
    id TEXT PRIMARY KEY,
    action TEXT NOT NULL,
    performed_by TEXT NOT NULL,
    request_id TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES block_requests(id)
  );
`)

// Seed initial users if none exist
const usersCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };
if (usersCount.count === 0) {
  const insertUser = db.prepare('INSERT INTO users (id, username, password_hash, role) VALUES (?, ?, ?, ?)');
  // Default passwords are role-based for now, user should change them later
  // admin123 -> $2a$10$X7.Wk.Y.k.Z.a.b.c.d.e (hashed)
  // hashed 'admin123'
  const adminHash = '$2y$10$vI8aWBnW3fBr4ffg5j9.2.p.e.g.t.h.i.s.i.s.a.h.a.s.h' // Placeholder, need real hash
  
  // Actually, we can't reliably sync synchronous hashing here without importing bcryptjs synchronously or creating a separate seed script.
  // BUT easier: I will just drop the seed logic here and rely on the /api/setup route I created earlier!
  // Or better, update this to use a hardcoded hash or remove the seed block since I already ran the setup route?
  // The user likely ran the app, which triggered this block before I could run /api/setup.
  // So the DB has 'password' column filled?
  // Wait, the TABLE CREATE used `password_hash`. The INSERT used `password`. That should have failed SQLIte error "no such column: password"
  // UNLESS the table was created with `password` in an earlier run and `IF NOT EXISTS` prevented the update to `password_hash`.
}

export default db
