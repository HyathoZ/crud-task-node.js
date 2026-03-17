async function getTasks(db) {
  const [rows] = await db.query("SELECT * FROM tasks")
  return rows
}

async function createTask(db, name, description, date) {
  await db.query(
    "INSERT INTO tasks (name, description, date) VALUES (?, ?, ?)",
    [name, description, date]
  )
}

async function updateTask(db, id, name, description, date) {
  await db.query(
    "UPDATE tasks SET name = ?, description = ?, date = ? WHERE id = ?",
    [name, description, date, id]
  )
}

async function deleteTask(db, id) {
  await db.query("DELETE FROM tasks WHERE id = ?", [id])
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
}