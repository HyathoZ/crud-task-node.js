const taskModel = require("../models/taskModel");

async function getTasks(request, reply) {
  const [rows] = await request.server.db.query("SELECT * FROM tasks");
  return rows;
}

async function createTask(request, reply) {
  const { name, description, date } = request.body;

  await request.server.db.query(
    `INSERT INTO tasks (name, description, date) VALUES (?, ?, ?)`,
    [name, description, date],
  );

  return { message: "Task criada" };
}
async function updateTask(request, reply) {
  const { id } = request.params;
  const { name, description, date } = request.body;

  await request.server.db.query(
    `UPDATE tasks SET name = ?, description = ?, date = ? WHERE id = ?`,
    [name, description, date, id],
  );
  return { message: "Task atualizada com sucesso" };
}
async function deleteTask(request, reply) {
  const { id } = request.params;

  await request.server.db.query(`DELETE FROM tasks WHERE id = ?`, [id]);
  return { message: "Task deletada com sucesso" };
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
