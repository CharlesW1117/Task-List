import db from "../client.js";

export async function createTask({ title, done, user_id }) {
  const result = await db.query(
    `INSERT INTO tasks (title, done, user_id)
     VALUES ($1, $2, $3)
     RETURNING *;`,
    [title, done, user_id],
  );
  return result.rows[0];
}

export async function getAllTasks() {
  const result = await db.query("SELECT * FROM tasks;");
  return result.rows;
}
