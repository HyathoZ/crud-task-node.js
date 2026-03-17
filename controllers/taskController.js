const taskModel = require("../models/taskModel")

async function getTasks(request, reply) {
  return await taskModel.getTasks(request.server.db)
}

async function createTask(request, reply) {
  const { name, description, date } = request.body

  if (!name) {
    return reply.status(400).send({ erro: "Nome é obrigatório" })
  }

  await taskModel.createTask(
    request.server.db,
    name,
    description,
    date
  )

  return { message: "Task criada" }
}

async function updateTask(request, reply) {
  const { id } = request.params
  const { name, description, date } = request.body

  await taskModel.updateTask(
    request.server.db,
    id,
    name,
    description,
    date
  )

  return { message: "Task atualizada com sucesso" }
}

async function deleteTask(request, reply) {
  const { id } = request.params

  await taskModel.deleteTask(request.server.db, id)

  return { message: "Task deletada com sucesso" }
}

module.exports ={
  getTasks,
  createTask,
  updateTask,
  deleteTask
}