const { v4: uuidv4 } = require("uuid");
const pool = require("../utils/db");

function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    completed: !!row.completed,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

async function addTask(title, description) {
  const id = uuidv4();

  await pool.execute(
    `INSERT INTO tasks (id, title, description, completed) VALUES (?, ?, ?, ?)`,
    [id, title, description || "", 0]
  );

  const [rows] = await pool.execute(
    `SELECT * FROM tasks WHERE id = ?`,
    [id]
  );

  return mapRow(rows[0]);
}


async function getAllTasks(completed) {
  if (completed !== undefined) {
    const isCompleted = completed === "true" ? 1 : 0;
    const [rows] = await pool.execute(
      `SELECT * FROM tasks WHERE completed = ? ORDER BY created_at DESC`,
     
      [isCompleted]
    );
    return rows.map(mapRow);
  } else {
    const [rows] = await pool.execute(
      `SELECT * FROM tasks ORDER BY created_at DESC`
    );
    return rows.map(mapRow);
  }
}

async function getTaskById(id) {
  const [rows] = await pool.execute(`SELECT * FROM tasks WHERE id = ?`, [id]);
  return mapRow(rows[0]);
}

async function updateTask(id, updates) {
  const fields = [];
  const params = [];

  if (updates.title !== undefined) {
    fields.push("title = ?");
    params.push(updates.title);
  }
  if (updates.description !== undefined) {
    fields.push("description = ?");
    params.push(updates.description);
  }

  if (fields.length === 0) {
    return getTaskById(id); 
  }

  const sql = `UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`;
  params.push(id);

  console.log("SQL:", sql);
  console.log("Params:", params);

  const [result] = await pool.execute(sql, params);

  if (result.affectedRows === 0) return null;
  return getTaskById(id);
}

async function deleteTask(id) {
  const task = await getTaskById(id);
  if (!task) return null;
  await pool.execute(`DELETE FROM tasks WHERE id = ?`, [id]);
  return task;
}

async function markTaskCompleted(id) {
  const [result] = await pool.execute(
    `UPDATE tasks SET completed = 1 WHERE id = ?`,
    [id]
  );
  if (result.affectedRows === 0) return null;
  return getTaskById(id);
}

module.exports = {
  addTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  markTaskCompleted
};
