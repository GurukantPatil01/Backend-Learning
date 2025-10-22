import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(':memory:');

//executing a query

db.exec(`
  CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  );
`);

//inserting data

db.exec(`
    CREATE TABLE todos {
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      completed BOOLEAN DEFAULT FALSE,
      user_id INTEGER,
      FOREIGN KEY (user_id) REFERENCES users(id)
    };
`)

export default db;