"use strict";

const taskController = require("../controllers/taskController");

module.exports = async function (fastify, opts) {
  fastify.post("/tasks", taskController.createTask);
  fastify.get("/tasks", taskController.getTasks);
  fastify.put("/tasks/update/:id", taskController.updateTask);
  fastify.delete("/tasks/delete/:id", taskController.deleteTask);

  fastify.get("/teste-db", async (request, reply) => {

  const [rows] = await request.server.db.query("SELECT NOW() as data");

  return rows;

});

};
